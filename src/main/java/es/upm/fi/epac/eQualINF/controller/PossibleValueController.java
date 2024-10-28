package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.PossibleValue;
import es.upm.fi.epac.eQualINF.service.PossibleValueManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
public class PossibleValueController {

    @Autowired
    private PossibleValueManagementService possibleValueManagementService;

    @GetMapping("/user/get-all-possible-values")
    public ResponseEntity<ReqRes> getAllPossibleValues() {
        return ResponseEntity.ok(possibleValueManagementService.getAllPossibleValues());
    }

    @DeleteMapping("/admin/delete-possible-value/{possibleValueId}")
    public ResponseEntity<ReqRes> deletePossibleValue(@PathVariable Integer possibleValueId) {
        return ResponseEntity.ok(possibleValueManagementService.deletePossibleValue(possibleValueId));
    }

    @GetMapping("/admin/get-possible-valueById/{id}")
    public ResponseEntity<ReqRes> getPossibleValueById(@PathVariable Integer id) {
        return ResponseEntity.ok(possibleValueManagementService.getPossibleValueById(id));
    }

    @PutMapping("/admin/update-possible-value/{possibleValueId}")
    public ResponseEntity<ReqRes> updatePossibleValue(@PathVariable Integer possibleValueId, @RequestBody PossibleValue reqres) {
        return ResponseEntity.ok(possibleValueManagementService.updatePossibleValue(possibleValueId, reqres));
    }

    @PostMapping("/admin/addPossibleValue")
    public ResponseEntity<ReqRes> addPossibleValue(@RequestBody ReqRes registration) {
        return ResponseEntity.ok(possibleValueManagementService.addPossibleValue(registration));
    }
}
