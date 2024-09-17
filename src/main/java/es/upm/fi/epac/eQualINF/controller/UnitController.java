package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.service.UnitManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class UnitController {
    @Autowired
    UnitManagementService unitManagementService;

    @GetMapping("/user/get-all-units")
    public ResponseEntity<ReqRes> getAllUnits(){
        return ResponseEntity.ok(unitManagementService.getAllUnits());
    }

    @GetMapping("/user/get-units/{unit_name}")
    public ResponseEntity<ReqRes> getUnitByName(@PathVariable String unit_name){
        return ResponseEntity.ok(unitManagementService.getUnitsByName(unit_name));
    }

    @DeleteMapping("/admin/delete-unit/{unitId}")
    public ResponseEntity<ReqRes> deleteUSer(@PathVariable Integer unitId){
        return ResponseEntity.ok(unitManagementService.deleteUnit(unitId));
    }
}
