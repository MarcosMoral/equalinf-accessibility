package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.Evidence;
import es.upm.fi.epac.eQualINF.service.EvidenceManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
public class EvidenceContrtoller {

    @Autowired
    private EvidenceManagementService evidenceManagementService;

    @GetMapping("/user/get-all-evidences")
    public ResponseEntity<ReqRes> getAllEvidences() {
        return ResponseEntity.ok(evidenceManagementService.getAllEvidences());
    }

    @DeleteMapping("/admin/delete-evidence/{evidenceId}")
    public ResponseEntity<ReqRes> deleteEvidence(@PathVariable Integer evidenceId) {
        return ResponseEntity.ok(evidenceManagementService.deleteEvidence(evidenceId));
    }

    @GetMapping("/admin/get-evidenceById/{id}")
    public ResponseEntity<ReqRes> getEvidenceById(@PathVariable Integer id) {
        return ResponseEntity.ok(evidenceManagementService.getEvidenceById(id));
    }

    @PutMapping("/admin/update-evidence/{evidenceId}")
    public ResponseEntity<ReqRes> updateEvidence(@PathVariable Integer evidenceId, @RequestBody Evidence reqres) {
        return ResponseEntity.ok(evidenceManagementService.updateEvidence(evidenceId, reqres));
    }

    @PostMapping("/admin/addEvidence")
    public ResponseEntity<ReqRes> addEvidence(@RequestBody ReqRes registration) {
        return ResponseEntity.ok(evidenceManagementService.addEvidence(registration));
    }

}
