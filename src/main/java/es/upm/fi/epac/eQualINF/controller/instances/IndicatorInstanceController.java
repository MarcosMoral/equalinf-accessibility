package es.upm.fi.epac.eQualINF.controller.instances;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.Indicator;
import es.upm.fi.epac.eQualINF.service.instances.IndicatorInstanceManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
public class IndicatorInstanceController {

    @Autowired
    private IndicatorInstanceManagementService indicatorInstanceManagementService;

    @GetMapping("/admin/get-all-indicator-instances")
    public ResponseEntity<ReqRes> getAllIndicatorInstances() {
        return ResponseEntity.ok(indicatorInstanceManagementService.getAllIndicatorInstances());
    }

    @GetMapping("/user/get-indicator-instances-by-process/{processId}")
    public ResponseEntity<ReqRes> getIndicatorInstancesByProcess(@PathVariable Integer processId) {
        return ResponseEntity.ok(indicatorInstanceManagementService.getIndicatorInstancesByProcess(processId));
    }

    @PutMapping("/user/upload-indicator-data/{indicatorInstanceId}")
    public ResponseEntity<ReqRes> uploadIndicator(@PathVariable Integer indicatorInstanceId, @RequestBody ReqRes reqres) {
        return ResponseEntity.ok(indicatorInstanceManagementService.upload(indicatorInstanceId, reqres));
    }
}