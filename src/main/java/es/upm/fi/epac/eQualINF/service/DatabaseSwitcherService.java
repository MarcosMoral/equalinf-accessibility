package es.upm.fi.epac.eQualINF.service;

import es.upm.fi.epac.eQualINF.BBDD.DatabaseContext;
import es.upm.fi.epac.eQualINF.dto.DBDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DatabaseSwitcherService {

    @Autowired
    private JdbcTemplate jdbcTemplate;


    public void switchDatabase(String databaseName) {
        DatabaseContext.setCurrentDatabase(databaseName);
    }

    public DBDTO getAllDatabases() {
        String query = "SHOW DATABASES";
        List<String> databaseList = jdbcTemplate.queryForList(query, String.class);
        DBDTO dbdto = new DBDTO();
        dbdto.setDatabaseName(databaseList);
        dbdto.setStatusCode(200);
        dbdto.setMessage("Get all databases successfully");
        return dbdto;
    }

    public void clearDatabaseContext() {
        DatabaseContext.clear();
    }
}