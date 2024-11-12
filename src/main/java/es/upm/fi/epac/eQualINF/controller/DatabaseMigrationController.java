package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.service.DatabaseMigrationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
public class DatabaseMigrationController {

    @Autowired
    private DatabaseMigrationService databaseMigrationService;

    @PostMapping("/admin/migrate/{year}/{originalDatabaseName}")
    public String migrateDatabase(@PathVariable String year, @PathVariable String originalDatabaseName) {
        String newDatabaseName = "pac_db_" + year;
        return databaseMigrationService.createDatabaseCopy(newDatabaseName, originalDatabaseName);
    }
}