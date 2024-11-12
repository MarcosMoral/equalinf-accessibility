package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.service.DatabaseMigrationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
public class DatabaseMigrationController {

    @Autowired
    private DatabaseMigrationService databaseMigrationService;

    @PostMapping("/admin/migrate/{year}")
    public String migrateDatabase(@PathVariable String year) {
        String newDatabaseName = "pac_db_" + year;
        return databaseMigrationService.createDatabaseCopy(newDatabaseName);
    }
}