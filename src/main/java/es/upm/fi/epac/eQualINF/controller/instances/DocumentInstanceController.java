package es.upm.fi.epac.eQualINF.controller.instances;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.service.instances.DocumentInstanceManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DocumentInstanceController {

    @Autowired
    private DocumentInstanceManagementService documentInstanceManagementService;

    @GetMapping("/user/get-all-document-instances")
    public ResponseEntity<ReqRes> getAllDocumentInstances() {
        return ResponseEntity.ok(documentInstanceManagementService.getAllDocumentInstances());
    }
}