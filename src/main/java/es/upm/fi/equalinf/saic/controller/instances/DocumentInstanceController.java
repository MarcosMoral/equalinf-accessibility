package es.upm.fi.equalinf.saic.controller.instances;

import es.upm.fi.equalinf.saic.BBDD.DatabaseContext;
import es.upm.fi.equalinf.saic.dto.ReqRes;
import es.upm.fi.equalinf.saic.model.PossibleValue;
import es.upm.fi.equalinf.saic.service.instances.DocumentInstanceManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.Paths;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class DocumentInstanceController {

    @Autowired
    private DocumentInstanceManagementService documentInstanceManagementService;

    @GetMapping("/admin/document-instance")
    public ResponseEntity<ReqRes> getAllDocumentInstances(@RequestParam String databaseName) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(documentInstanceManagementService.getAllDocumentInstances());
        } finally {
            DatabaseContext.clear();
        }
    }

    @GetMapping("/admin/invalid-document-instance")
    public ResponseEntity<ReqRes> getInvalidDocumentInstances(@RequestParam String databaseName) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(documentInstanceManagementService.getInvalidDocumentInstances());
        } finally {
            DatabaseContext.clear();
        }
    }

    @GetMapping("/user/document-instance/{processId}")
    public ResponseEntity<ReqRes> getDocumentInstancesByProcess(@RequestParam String databaseName, @PathVariable Integer processId) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(documentInstanceManagementService.getDocumentInstancesByProcess(processId));
        } finally {
            DatabaseContext.clear();
        }
    }

    @GetMapping("/user/linked-document-instance/{processId}")
    public ResponseEntity<ReqRes> getLinkedDocumentInstancesByProcess(@RequestParam String databaseName, @PathVariable Integer processId) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(documentInstanceManagementService.getLinkedDocumentInstancesByProcess(processId));
        } finally {
            DatabaseContext.clear();
        }
    }

    @PutMapping("/user/document-file/{instanceId}")
    public ResponseEntity<ReqRes> uploadDocumentFile(@RequestParam String databaseName,
                                                     @PathVariable Integer instanceId, @RequestParam("file") MultipartFile file) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(documentInstanceManagementService.upload(instanceId, file));
        } finally {
            DatabaseContext.clear();
        }
    }

    @PutMapping("/user/document-instance/{instanceId}")
    public ResponseEntity<ReqRes> validDocumentFile(@RequestParam String databaseName, @PathVariable Integer instanceId) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(documentInstanceManagementService.stillValid(instanceId));
        } finally {
            DatabaseContext.clear();
        }
    }

    @PutMapping("/admin/document-instance/{instanceId}")
    public ResponseEntity<ReqRes> set_omission_reason(@RequestParam String databaseName, @PathVariable Integer instanceId,
                                                      @RequestParam String reason) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(documentInstanceManagementService.set_omission_reason(instanceId, reason));
        } finally {
            DatabaseContext.clear();
        }
    }

    @CrossOrigin(exposedHeaders = "Content-Disposition")
    @GetMapping("/user/document-file/{instanceId}")
    public ResponseEntity<?> download(@RequestParam String databaseName, @PathVariable Integer instanceId) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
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
        } finally {
            DatabaseContext.clear();
        }
    }

    @PutMapping("/user/document-link/{instanceId}")
    public ResponseEntity<ReqRes> uploadDocumentLink(@RequestParam String databaseName,
                                                     @PathVariable Integer instanceId, @RequestBody ReqRes path) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(documentInstanceManagementService.uploadLink(instanceId, path));
        } finally {
            DatabaseContext.clear();
        }
    }

    @PostMapping("/admin/document-instance")
    public ResponseEntity<ReqRes> createDocumentInstancesForNewAttributeValues(@RequestParam String databaseName, @RequestBody List<PossibleValue> newValues) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(documentInstanceManagementService.createDocumentInstancesForNewAttributeValues(newValues));
        } finally {
            DatabaseContext.clear();
        }
    }

}