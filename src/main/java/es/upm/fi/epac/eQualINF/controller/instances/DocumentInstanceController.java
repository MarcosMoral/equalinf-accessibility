package es.upm.fi.epac.eQualINF.controller.instances;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.instances.DocumentInstance;
import es.upm.fi.epac.eQualINF.repository.instances.DocumentInstanceRepository;
import es.upm.fi.epac.eQualINF.service.instances.DocumentInstanceManagementService;
import jakarta.annotation.Resource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.FileSystemResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.Path;
import java.nio.file.Paths;

@RestController
public class DocumentInstanceController {

    @Autowired
    private DocumentInstanceManagementService documentInstanceManagementService;

    @Autowired
    private DocumentInstanceRepository documentInstanceRepository;

    @GetMapping("/admin/get-all-document-instances")
    public ResponseEntity<ReqRes> getAllDocumentInstances() {
        return ResponseEntity.ok(documentInstanceManagementService.getAllDocumentInstances());
    }

    @GetMapping("/user/get-document-instances-by-process/{processId}")
    public ResponseEntity<ReqRes> getDocumentInstancesByProcess(@PathVariable Integer processId) {
        return ResponseEntity.ok(documentInstanceManagementService.getDocumentInstancesByProcess(processId));
    }

    @PostMapping("/user/update-document-file/{instanceId}")
    public ResponseEntity<ReqRes> updateDocumentFile(@PathVariable Integer instanceId, @RequestParam("file") MultipartFile file) {
        return ResponseEntity.ok(documentInstanceManagementService.upload(instanceId, file));
    }

    @GetMapping("/user/download/{instanceId}")
    public ResponseEntity<Resource> downloadFile(@PathVariable Integer instanceId) {
        DocumentInstance instance = documentInstanceRepository.findById(instanceId)
                .orElseThrow(() -> new RuntimeException("Document not found"));

        Path filePath = Paths.get(instance.getField());
        Resource resource = (Resource) new FileSystemResource(filePath);

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"" + instance.getDocument_name() + "\"")
                .contentType(MediaType.APPLICATION_OCTET_STREAM)
                .body(resource);
    }
}