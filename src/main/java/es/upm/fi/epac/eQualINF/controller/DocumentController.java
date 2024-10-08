package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.Document;
import es.upm.fi.epac.eQualINF.service.DocumentManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
public class DocumentController {

    @Autowired
    private DocumentManagementService documentManagementService;

    @GetMapping("/user/get-all-documents")
    public ResponseEntity<ReqRes> getAllDocuments() {
        return ResponseEntity.ok(documentManagementService.getAllDocuments());
    }

    @DeleteMapping("/admin/delete-document/{documentId}")
    public ResponseEntity<ReqRes> deleteDocument(@PathVariable Integer documentId) {
        return ResponseEntity.ok(documentManagementService.deleteDocument(documentId));
    }

    @GetMapping("/admin/get-documentById/{id}")
    public ResponseEntity<ReqRes> getDocumentById(@PathVariable Integer id) {
        return ResponseEntity.ok(documentManagementService.getDocumentById(id));
    }

    @PutMapping("/admin/update-document/{documentId}")
    public ResponseEntity<ReqRes> updateDocument(@PathVariable Integer documentId, @RequestBody Document reqres) {
        return ResponseEntity.ok(documentManagementService.updateDocument(documentId, reqres));
    }

    @PostMapping("/admin/addDocument")
    public ResponseEntity<ReqRes> addDocument(@RequestBody ReqRes registration) {
        return ResponseEntity.ok(documentManagementService.addDocument(registration));
    }

}
