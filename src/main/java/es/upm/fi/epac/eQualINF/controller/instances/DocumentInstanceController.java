package es.upm.fi.epac.eQualINF.controller.instances;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.service.instances.DocumentInstanceManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.Paths;
import java.util.Map;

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

    @PostMapping("/user/upload-document-file/{instanceId}")
    public ResponseEntity<ReqRes> uploadDocumentFile(@PathVariable Integer instanceId, @RequestParam("file") MultipartFile file) {
        return ResponseEntity.ok(documentInstanceManagementService.upload(instanceId, file));
    }

    @PostMapping("/user/valid-document-file/{instanceId}")
    public ResponseEntity<ReqRes> validDocumentFile(@PathVariable Integer instanceId) {
        return ResponseEntity.ok(documentInstanceManagementService.stillValid(instanceId));
    }

    @CrossOrigin(exposedHeaders = "Content-Disposition")
    @GetMapping("/user/download-document-file/{instanceId}")
    public ResponseEntity<?> download(@PathVariable Integer instanceId) {
        ReqRes response = documentInstanceManagementService.download(instanceId);
        if (response.getStatusCode() == 200) {
            String filePath = response.getField();
            String fileName = Paths.get(filePath).getFileName().toString();
            int firstUnderscoreIndex = fileName.indexOf("_");
            if (firstUnderscoreIndex != -1) {
                fileName = fileName.substring(firstUnderscoreIndex + 1);
            }
            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION,
                            "attachment; filename=\"" + fileName + "\"")
                    .contentType(MediaType.APPLICATION_OCTET_STREAM)
                    .body(response.getFileData());
        } else {
            return ResponseEntity.status(response.getStatusCode())
                    .body(Map.of(
                            "status", response.getStatusCode(),
                            "message", response.getMessage()
                    ));
        }
    }

    @PutMapping("/user/upload-document-link/{instanceId}")
    public ResponseEntity<ReqRes> uploadDocumentLink(@PathVariable Integer instanceId, @RequestBody ReqRes path) {
        return ResponseEntity.ok(documentInstanceManagementService.uploadLink(instanceId, path));
    }

}