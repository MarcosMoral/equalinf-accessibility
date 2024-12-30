package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.dto.DBDTO;
import es.upm.fi.epac.eQualINF.dto.DataBase;
import es.upm.fi.epac.eQualINF.service.DatabaseSwitcherService;
import es.upm.fi.epac.eQualINF.service.instances.DocumentInstanceManagementService;
import es.upm.fi.epac.eQualINF.service.instances.EvidenceInstanceManagementService;
import es.upm.fi.epac.eQualINF.service.instances.IndicatorInstanceManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

@RestController
public class DatabaseSwitcherController {

    @Autowired
    private DatabaseSwitcherService databaseSwitcherService;

    @Autowired
    private DocumentInstanceManagementService documentInstanceManagementService;

    @Autowired
    private EvidenceInstanceManagementService evidenceInstanceManagementService;

    @Autowired
    private IndicatorInstanceManagementService indicatorInstanceManagementService;


    @PostMapping("/user/switch")
    public ResponseEntity<String> switchDatabase(@RequestBody DataBase dbRequest) {
        databaseSwitcherService.switchDatabase(dbRequest.getDatabaseName());
        return ResponseEntity.ok("Database switched to: " + dbRequest.getDatabaseName());
    }

    @PostMapping("/auth/switch-to-last")
    public ResponseEntity<String> switchDatabaseToLast() {

        List<String> databaseNames = new ArrayList<>();
        try (Connection connection = DriverManager.getConnection("jdbc:mysql://localhost:3306", "admin", "asdf1234");
             Statement statement = connection.createStatement();
             ResultSet resultSet = statement.executeQuery("SHOW DATABASES")) {
            while (resultSet.next()) {
                if (resultSet.getString(1).startsWith("pac_db")) databaseNames.add(resultSet.getString(1));
            }
        } catch (SQLException e) {
            throw new RuntimeException(e);
        }
        databaseSwitcherService.switchDatabase(databaseNames.get(databaseNames.size() - 1));
        return ResponseEntity.ok("Database switched to: " + databaseNames.get(databaseNames.size() - 1));
    }

    @GetMapping("/admin/get-all-databases")
    public ResponseEntity<DBDTO> getAllDatabases() {
        return ResponseEntity.ok(databaseSwitcherService.getAllDatabases());
    }

    @GetMapping("/user/get-all-databases-deployed")
    public ResponseEntity<DBDTO> getAllDatabasesDeployed() {
        return ResponseEntity.ok(databaseSwitcherService.getAllDatabasesDeployed());
    }

    @GetMapping("/user/get-all-databases-closed")
    public ResponseEntity<DBDTO> getAllDatabasesClosed() {
        return ResponseEntity.ok(databaseSwitcherService.getAllDatabasesClosed());
    }

    @PostMapping("/admin/toDeployed")
    public ResponseEntity<String> changeToDeployed(@RequestBody DataBase dbRequest) {
        String result = databaseSwitcherService.changeStateToDeployed(dbRequest.getDatabaseName());

        if (!result.contains("se ha cambiado")) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(result);
        }

        databaseSwitcherService.switchDatabase(dbRequest.getDatabaseName());
        documentInstanceManagementService.createAllDocumentInstances();
        evidenceInstanceManagementService.createAllEvidenceInstances();
        indicatorInstanceManagementService.createAllIndicatorInstances();

        return ResponseEntity.ok(result);
    }

    @PostMapping("/admin/toClosed")
    public ResponseEntity<String> changeToClosed(@RequestBody DataBase dbRequest) {
        String result = databaseSwitcherService.changeStateToClosed(dbRequest.getDatabaseName());
        if (result.contains("se ha cambiado")) {
            return ResponseEntity.ok(result);
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(result);
        }
    }

    @PutMapping("/admin/change-version")
    public ResponseEntity<String> changeVersion(@RequestBody DataBase dbRequest) {
        try {
            String result = databaseSwitcherService.changeVersion(dbRequest.getDatabaseName(), dbRequest.getVersion());
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error al actualizar la versión: " + e.getMessage());
        }
    }

}
