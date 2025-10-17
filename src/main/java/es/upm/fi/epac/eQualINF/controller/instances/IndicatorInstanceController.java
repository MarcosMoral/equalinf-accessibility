package es.upm.fi.epac.eQualINF.controller.instances;

import es.upm.fi.epac.eQualINF.BBDD.DatabaseContext;
import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.PossibleValue;
import es.upm.fi.epac.eQualINF.service.instances.IndicatorInstanceManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class IndicatorInstanceController {

    @Autowired
    private IndicatorInstanceManagementService indicatorInstanceManagementService;

    @GetMapping("/admin/indicator-instance")
    public ResponseEntity<ReqRes> getAllIndicatorInstances(@RequestParam String databaseName) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(indicatorInstanceManagementService.getAllIndicatorInstances());
        } finally {
            DatabaseContext.clear();
        }
    }

    @GetMapping("/admin/invalid-indicator-instance")
    public ResponseEntity<ReqRes> getInvalidIndicatorInstances(@RequestParam String databaseName) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(indicatorInstanceManagementService.getInvalidIndicatorInstances());
        } finally {
            DatabaseContext.clear();
        }
    }

    @GetMapping("/user/indicator-instance/{processId}")
    public ResponseEntity<ReqRes> getIndicatorInstancesByProcess(@RequestParam String databaseName, @PathVariable Integer processId) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(indicatorInstanceManagementService.getIndicatorInstancesByProcess(processId));
        } finally {
            DatabaseContext.clear();
        }
    }

    @PutMapping("/user/indicator-data/{indicatorInstanceId}")
    public ResponseEntity<ReqRes> uploadIndicator(@RequestParam String databaseName,
                                                  @PathVariable Integer indicatorInstanceId, @RequestBody ReqRes reqres) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(indicatorInstanceManagementService.upload(indicatorInstanceId, reqres));
        } finally {
            DatabaseContext.clear();
        }
    }

    @PutMapping("/user/indicator-instance/{indicatorInstanceId}")
    public ResponseEntity<ReqRes> changeEnable(@RequestParam String databaseName,
                                                  @PathVariable Integer indicatorInstanceId, @RequestBody ReqRes reqres) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(indicatorInstanceManagementService.changeEnable(indicatorInstanceId, reqres));
        } finally {
            DatabaseContext.clear();
        }
    }

    @PutMapping("/admin/indicator-instance/{instanceId}")
    public ResponseEntity<ReqRes> set_omission_reason(@RequestParam String databaseName, @PathVariable Integer instanceId,
                                                      @RequestParam String reason) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(indicatorInstanceManagementService.set_omission_reason(instanceId, reason));
        } finally {
            DatabaseContext.clear();
        }
    }

    @PostMapping("/admin/indicator-instance")
    public ResponseEntity<ReqRes> createIndicatorInstancesForNewAttributeValues(@RequestParam String databaseName, @RequestBody List<PossibleValue> newValues) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(indicatorInstanceManagementService.createIndicatorInstancesForNewAttributeValues(newValues));
        } finally {
            DatabaseContext.clear();
        }
    }
}