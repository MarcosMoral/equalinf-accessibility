package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.dto.DBDTO;
import es.upm.fi.epac.eQualINF.service.DatabaseSwitcherService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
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

    @PostMapping("/admin/toDeployed/{databaseName}")
    public ResponseEntity<String> changeToDeployed(@PathVariable String databaseName) {
        String result = databaseSwitcherService.changeStateToDeployed(databaseName);
        if (result.contains("se ha cambiado")) {
            return ResponseEntity.ok(result);
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(result);
        }
    }

    @PostMapping("/admin/toClosed/{databaseName}")
    public ResponseEntity<String> changeToClosed(@PathVariable String databaseName) {
        String result = databaseSwitcherService.changeStateToClosed(databaseName);
        if (result.contains("se ha cambiado")) {
            return ResponseEntity.ok(result);
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(result);
        }
    }
}
