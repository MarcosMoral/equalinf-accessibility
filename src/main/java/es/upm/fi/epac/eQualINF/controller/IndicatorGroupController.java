package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.IndicatorGroup;
import es.upm.fi.epac.eQualINF.service.IndicatorGroupManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
public class IndicatorGroupController {

    @Autowired
    private IndicatorGroupManagementService indicatorGroupManagementService;

    @GetMapping("/user/get-all-indicatorGroups")
    public ResponseEntity<ReqRes> getAllIndicatorGroups() {
        return ResponseEntity.ok(indicatorGroupManagementService.getAllIndicatorGroups());
    }

    @DeleteMapping("/admin/delete-indicatorGroup/{indicatorGroupId}")
    public ResponseEntity<ReqRes> deleteIndicatorGroup(@PathVariable Integer indicatorGroupId) {
        return ResponseEntity.ok(indicatorGroupManagementService.deleteIndicatorGroup(indicatorGroupId));
    }

    @GetMapping("/admin/get-indicatorGroupById/{id}")
    public ResponseEntity<ReqRes> getIndicatorGroupById(@PathVariable Integer id) {
        return ResponseEntity.ok(indicatorGroupManagementService.getIndicatorGroupById(id));
    }

    @PutMapping("/admin/update-indicatorGroup/{indicatorGroupId}")
    public ResponseEntity<ReqRes> updateIndicatorGroup(@PathVariable Integer indicatorGroupId, @RequestBody IndicatorGroup reqres) {
        return ResponseEntity.ok(indicatorGroupManagementService.updateIndicatorGroup(indicatorGroupId, reqres));
    }

    @PostMapping("/admin/addIndicatorGroup")
    public ResponseEntity<ReqRes> addIndicatorGroup(@RequestBody ReqRes registration) {
        return ResponseEntity.ok(indicatorGroupManagementService.addIndicatorGroup(registration));
    }
}
