package es.upm.fi.epac.eQualINF.controller.instances;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.service.instances.DocumentInstanceManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DocumentInstanceController {

    @Autowired
    private DocumentInstanceManagementService documentInstanceManagementService;

    @GetMapping("/admin/get-all-document-instances")
    public ResponseEntity<ReqRes> getAllDocumentInstances() {
        return ResponseEntity.ok(documentInstanceManagementService.getAllDocumentInstances());
    }

    @GetMapping("/user/get-document-instances-by-process/{processId}")
    public ResponseEntity<ReqRes> getDocumentInstancesByProcess(@PathVariable Integer processId) {
        return ResponseEntity.ok(documentInstanceManagementService.getDocumentInstancesByProcess(processId));
    }
}