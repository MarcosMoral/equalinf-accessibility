package es.upm.fi.epac.eQualINF.controller.instances;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.service.instances.EvidenceInstanceManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class EvidenceInstanceController {

    @Autowired
    private EvidenceInstanceManagementService evidenceInstanceManagementService;

    @GetMapping("/admin/get-all-evidence-instances")
    public ResponseEntity<ReqRes> getAllEvidenceInstances() {
        return ResponseEntity.ok(evidenceInstanceManagementService.getAllEvidenceInstances());
    }

    @GetMapping("/user/get-evidence-instances-by-process/{processId}")
    public ResponseEntity<ReqRes> getEvidenceInstancesByProcess(@PathVariable Integer processId) {
        return ResponseEntity.ok(evidenceInstanceManagementService.getEvidenceInstancesByProcess(processId));
    }
}