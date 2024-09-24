package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.Unit;
import es.upm.fi.epac.eQualINF.service.UnitManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
public class UnitController {
    @Autowired
    UnitManagementService unitManagementService;

    /**
     * Endpoint para obtener todas las unidades de sda.fasfsad
     * @return ResponseEntity todas las unidades
     */
    @GetMapping("/user/get-all-units")
    public ResponseEntity<ReqRes> getAllUnits(){
        return ResponseEntity.ok(unitManagementService.getAllUnits());
    }

    /**
     *
     * @param unit_name
     * @return
     */
    @GetMapping("/user/get-units/{unit_name}")
    public ResponseEntity<ReqRes> getUnitByName(@PathVariable String unit_name){
        return ResponseEntity.ok(unitManagementService.getUnitsByName(unit_name));
    }

    @DeleteMapping("/admin/delete-unit/{unitId}")
    public ResponseEntity<ReqRes> deleteUSer(@PathVariable Integer unitId){
        return ResponseEntity.ok(unitManagementService.deleteUnit(unitId));
    }

    @GetMapping("/admin/get-unitById/{id}")
    public ResponseEntity<ReqRes> getUnitById(@PathVariable Integer id){
        return ResponseEntity.ok(unitManagementService.getUnitById(id));
    }

    @PutMapping("/admin/update-unit/{unitId}")
    public ResponseEntity<ReqRes> updateUnit(@PathVariable Integer unitId, @RequestBody Unit reqres){
        return ResponseEntity.ok(unitManagementService.updateUnit(unitId, reqres));
    }

    @PostMapping("/admin/addUnit")
    public ResponseEntity<ReqRes> addUnit(@RequestBody ReqRes registration) {
        return ResponseEntity.ok(unitManagementService.addUnit(registration));
    }
}
