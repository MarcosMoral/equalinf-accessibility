package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.Indicator;
import es.upm.fi.epac.eQualINF.service.IndicatorManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
public class IndicatorController {

    @Autowired
    private IndicatorManagementService indicatorManagementService;

    @GetMapping("/user/get-all-indicators")
    public ResponseEntity<ReqRes> getAllIndicators() {
        return ResponseEntity.ok(indicatorManagementService.getAllIndicators());
    }

    @DeleteMapping("/admin/delete-indicator/{indicatorId}")
    public ResponseEntity<ReqRes> deleteIndicator(@PathVariable Integer indicatorId) {
        return ResponseEntity.ok(indicatorManagementService.deleteIndicator(indicatorId));
    }

    @GetMapping("/admin/get-indicatorById/{id}")
    public ResponseEntity<ReqRes> getIndicatorById(@PathVariable Integer id) {
        return ResponseEntity.ok(indicatorManagementService.getIndicatorById(id));
    }

    @PutMapping("/admin/update-indicator/{indicatorId}")
    public ResponseEntity<ReqRes> updateIndicator(@PathVariable Integer indicatorId, @RequestBody Indicator reqres) {
        return ResponseEntity.ok(indicatorManagementService.updateIndicator(indicatorId, reqres));
    }

    @PostMapping("/admin/addIndicator")
    public ResponseEntity<ReqRes> addIndicator(@RequestBody ReqRes registration) {
        return ResponseEntity.ok(indicatorManagementService.addIndicator(registration));
    }

}
