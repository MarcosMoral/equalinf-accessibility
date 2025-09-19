package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.dto.DBDTO;
import es.upm.fi.epac.eQualINF.service.DatabaseMigrationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class DatabaseMigrationController {

    @Autowired
    private DatabaseMigrationService databaseMigrationService;

    @PostMapping("/admin/database")
    public String migrateDatabase(@RequestBody DBDTO request) {
        String newDatabaseName = "pac_db_" + request.getNewDatabaseYear();
        String originalDatabaseName = "pac_db_" + request.getOriginalDatabaseYear();
        return databaseMigrationService.createDatabaseCopy(newDatabaseName, originalDatabaseName, request.getVersion());
    }
}