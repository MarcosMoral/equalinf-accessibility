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

@Service
public class DatabaseSwitcherService {

    @Autowired
    private JdbcTemplate jdbcTemplate;


    public void switchDatabase(String databaseName) {
        DatabaseContext.setCurrentDatabase(databaseName);
    }

    public DBDTO getAllDatabases() {
        DBDTO dbdto = new DBDTO();
        List<DataBase> dataBaseList = new ArrayList<>();

        try {
            // Obtener la lista de nombres de todas las bases de datos
            String queryDatabases = "SHOW DATABASES";
            List<String> databaseNames = jdbcTemplate.queryForList(queryDatabases, String.class);

            // Iterar sobre cada base de datos
            for (String dbName : databaseNames) {
                // Saltar las bases de datos del sistema
                if (dbName.equals("mysql") || dbName.equals("information_schema") || dbName.equals("performance_schema") || dbName.equals("sys")) {
                    continue;
                }

                DataBase dbInfo = new DataBase();
                dbInfo.setDatabaseName(dbName);

                // Obtener el estado y la versión de dbstate
                String queryStateVersion = "SELECT state, version FROM " + dbName + ".dbstate WHERE id = 1";
                Map<String, Object> stateVersionMap = jdbcTemplate.queryForMap(queryStateVersion);
                dbInfo.setState((String) stateVersionMap.get("state"));
                dbInfo.setVersion((String) stateVersionMap.get("version"));

                // Contar procesos de cada tipo en la base de datos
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

                // Contar documentos
                String queryDocumentCount = "SELECT COUNT(*) FROM " + dbName + ".document";
                dbInfo.setNDocuments(jdbcTemplate.queryForObject(queryDocumentCount, Integer.class));

                // Contar evidencias
                String queryEvidenceCount = "SELECT COUNT(*) FROM " + dbName + ".evidence";
                dbInfo.setNEvidences(jdbcTemplate.queryForObject(queryEvidenceCount, Integer.class));

                // Contar indicadores
                String queryIndicatorCount = "SELECT COUNT(*) FROM " + dbName + ".indicator";
                dbInfo.setNIndicators(jdbcTemplate.queryForObject(queryIndicatorCount, Integer.class));

                // Añadir la información de la base de datos a la lista
                dataBaseList.add(dbInfo);
            }

            // Configurar la respuesta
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

    public void clearDatabaseContext() {
        DatabaseContext.clear();
    }
}