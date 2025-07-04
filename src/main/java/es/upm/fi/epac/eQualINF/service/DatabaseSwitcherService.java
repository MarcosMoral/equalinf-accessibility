package es.upm.fi.epac.eQualINF.service;

import es.upm.fi.epac.eQualINF.BBDD.DatabaseContext;
import es.upm.fi.epac.eQualINF.dto.DBDTO;
import es.upm.fi.epac.eQualINF.dto.DataBase;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class DatabaseSwitcherService {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public DBDTO getAllDatabases() {
        DBDTO dbdto = new DBDTO();
        List<DataBase> dataBaseList = new ArrayList<>();

        try {
            String queryDatabases = "SHOW DATABASES";
            List<String> databaseNames = jdbcTemplate.queryForList(queryDatabases, String.class);

            for (String dbName : databaseNames) {
                if (!dbName.startsWith("pac_db")) {
                    continue;
                }

                DataBase dbInfo = new DataBase();
                dbInfo.setDatabaseName(dbName);

                String queryStateVersion = "SELECT state, version FROM " + dbName + ".dbstate WHERE id = 1";
                Map<String, Object> stateVersionMap = jdbcTemplate.queryForMap(queryStateVersion);
                dbInfo.setState((String) stateVersionMap.get("state"));
                dbInfo.setVersion((String) stateVersionMap.get("version"));

                String queryProcessCounts = "SELECT type, COUNT(*) as count FROM " + dbName + ".process GROUP BY type";
                List<Map<String, Object>> processCounts = jdbcTemplate.queryForList(queryProcessCounts);
                for (Map<String, Object> row : processCounts) {
                    String type = (String) row.get("type");
                    int count = ((Long) row.get("count")).intValue();
                    switch (type) {
                        case "Estratégico":
                            dbInfo.setNStrategicsProcesses(count);
                            break;
                        case "Clave":
                            dbInfo.setNKeysProcesses(count);
                            break;
                        case "Soporte":
                            dbInfo.setNSupportsProcesses(count);
                            break;
                    }
                }
                String queryDocumentCount = "SELECT COUNT(*) FROM " + dbName + ".document";
                dbInfo.setNDocuments(jdbcTemplate.queryForObject(queryDocumentCount, Integer.class));

                String queryEvidenceCount = "SELECT COUNT(*) FROM " + dbName + ".evidence";
                dbInfo.setNEvidences(jdbcTemplate.queryForObject(queryEvidenceCount, Integer.class));

                String queryIndicatorCount = "SELECT COUNT(*) FROM " + dbName + ".indicator";
                dbInfo.setNIndicators(jdbcTemplate.queryForObject(queryIndicatorCount, Integer.class));

                dataBaseList.add(dbInfo);
            }
            dbdto.setDataBaseList(dataBaseList);
            dbdto.setStatusCode(200);
            dbdto.setMessage("Get all databases successfully");
        } catch (Exception e) {
            dbdto.setStatusCode(500);
            dbdto.setError("Error retrieving databases: " + e.getMessage());
        }

        return dbdto;
    }

    public String changeStateToDeployed(String databaseName) {
        String queryCheckState = "SELECT state FROM " + databaseName + ".dbstate WHERE id = 1";
        String queryUpdateState = "UPDATE " + databaseName + ".dbstate SET state = 'Desplegado' WHERE id = 1 AND state = 'Abierto'";

        try {
            String currentState = jdbcTemplate.queryForObject(queryCheckState, String.class);
            if (!"Abierto".equals(currentState)) {
                return "El estado actual no es 'Abierto'. No se puede cambiar a 'Desplegado'.";
            }
            int rowsUpdated = jdbcTemplate.update(queryUpdateState);
            if (rowsUpdated > 0) {
                return "El estado de la base de datos '" + databaseName + "' se ha cambiado a 'Desplegado'.";
            } else {
                return "No se pudo actualizar el estado a 'Desplegado'.";
            }
        } catch (Exception e) {
            e.printStackTrace();
            return "Error al intentar cambiar el estado a 'Desplegado': " + e.getMessage();
        }
    }

    public String changeStateToClosed(String databaseName) {
        String queryCheckState = "SELECT state FROM " + databaseName + ".dbstate WHERE id = 1";
        String queryUpdateState = "UPDATE " + databaseName + ".dbstate SET state = 'Cerrado' WHERE id = 1 AND state = 'Desplegado'";

        try {
            String currentState = jdbcTemplate.queryForObject(queryCheckState, String.class);
            if (!"Desplegado".equals(currentState)) {
                return "El estado actual no es 'Desplegado'. No se puede cambiar a 'Cerrado'.";
            }
            int rowsUpdated = jdbcTemplate.update(queryUpdateState);
            if (rowsUpdated > 0) {
                return "El estado de la base de datos '" + databaseName + "' se ha cambiado a 'Cerrado'.";
            } else {
                return "No se pudo actualizar el estado a 'Cerrado'.";
            }
        } catch (Exception e) {
            e.printStackTrace();
            return "Error al intentar cambiar el estado a 'Cerrado': " + e.getMessage();
        }
    }

    public String purgeDatabase(String databaseName) {
        String queryDropSchema = "DROP SCHEMA " + databaseName;

        try {
            jdbcTemplate.execute(queryDropSchema);
            return "El esquema de la base de datos '" + databaseName + "' se ha eliminado correctamente.";
        } catch (Exception e) {
            e.printStackTrace();
            return "Error al intentar eliminar el esquema de la base de datos: " + e.getMessage();
        }
    }

    public String changeVersion(String databaseName, String newVersion) {
        String queryUpdateVersion = "UPDATE " + databaseName + ".dbstate SET version = ? WHERE id = 1";

        try {
            int rowsUpdated = jdbcTemplate.update(queryUpdateVersion, newVersion);

            if (rowsUpdated > 0) {
                return "La versión de la base de datos '" + databaseName + "' se ha actualizado a '" + newVersion + "'.";
            } else {
                return "No se pudo actualizar la versión.";
            }
        } catch (Exception e) {
            e.printStackTrace();
            return "Error al intentar cambiar la versión: " + e.getMessage();
        }
    }

    public void clearDatabaseContext() {
        DatabaseContext.clear();
    }

    public DBDTO getAllDatabasesDeployed() {
        DBDTO allDatabases = getAllDatabases();
        if (allDatabases.getStatusCode() != 200) {
            return allDatabases;
        }

        List<DataBase> deployedDatabases = allDatabases.getDataBaseList().stream()
                .filter(db -> "Desplegado".equalsIgnoreCase(db.getState()))
                .collect(Collectors.toList());

        DBDTO deployedDTO = new DBDTO();
        deployedDTO.setDataBaseList(deployedDatabases);
        deployedDTO.setStatusCode(200);
        deployedDTO.setMessage("Get all deployed databases successfully");

        return deployedDTO;
    }

    public DBDTO getAllDatabasesClosed() {
        DBDTO allDatabases = getAllDatabases();
        if (allDatabases.getStatusCode() != 200) {
            return allDatabases;
        }

        List<DataBase> closedDatabases = allDatabases.getDataBaseList().stream()
                .filter(db -> "Cerrado".equalsIgnoreCase(db.getState()))
                .collect(Collectors.toList());

        DBDTO closedDTO = new DBDTO();
        closedDTO.setDataBaseList(closedDatabases);
        closedDTO.setStatusCode(200);
        closedDTO.setMessage("Get all closed databases successfully");

        return closedDTO;
    }

}