package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.dto.DBDTO;
import es.upm.fi.epac.eQualINF.service.DatabaseSwitcherService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DatabaseSwitcherController {

    @Autowired
    private DatabaseSwitcherService databaseSwitcherService;

    @GetMapping("/admin/switch/{databaseName}")
    public String switchDatabase(@PathVariable String databaseName) {
        databaseSwitcherService.switchDatabase(databaseName);
        return "Database switched to: " + databaseName;
    }

    @GetMapping("/admin/get-all-databases")
    public ResponseEntity<DBDTO> getAllDatabases() {
        return ResponseEntity.ok(databaseSwitcherService.getAllDatabases());
    }
}
