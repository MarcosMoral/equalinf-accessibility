package es.upm.fi.epac.eQualINF.controller.instances;

import es.upm.fi.epac.eQualINF.BBDD.DatabaseContext;
import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.service.instances.IndicatorInstanceManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class IndicatorInstanceController {

    @Autowired
    private IndicatorInstanceManagementService indicatorInstanceManagementService;

    @GetMapping("/admin/get-all-indicator-instances")
    public ResponseEntity<ReqRes> getAllIndicatorInstances(@RequestParam String databaseName) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(indicatorInstanceManagementService.getAllIndicatorInstances());
        } finally {
            DatabaseContext.clear();
        }
    }

    @GetMapping("/user/get-indicator-instances-by-process/{processId}")
    public ResponseEntity<ReqRes> getIndicatorInstancesByProcess(@RequestParam String databaseName, @PathVariable Integer processId) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(indicatorInstanceManagementService.getIndicatorInstancesByProcess(processId));
        } finally {
            DatabaseContext.clear();
        }
    }

    @PutMapping("/user/upload-indicator-data/{indicatorInstanceId}")
    public ResponseEntity<ReqRes> uploadIndicator(@RequestParam String databaseName,
                                                  @PathVariable Integer indicatorInstanceId, @RequestBody ReqRes reqres) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(indicatorInstanceManagementService.upload(indicatorInstanceId, reqres));
        } finally {
            DatabaseContext.clear();
        }
    }

    @PutMapping("/user/changeEnable/{indicatorInstanceId}")
    public ResponseEntity<ReqRes> changeEnable(@RequestParam String databaseName,
                                                  @PathVariable Integer indicatorInstanceId, @RequestBody ReqRes reqres) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(indicatorInstanceManagementService.changeEnable(indicatorInstanceId, reqres.getEnable()));
        } finally {
            DatabaseContext.clear();
        }
    }
}