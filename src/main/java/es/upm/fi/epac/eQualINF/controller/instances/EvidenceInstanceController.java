package es.upm.fi.epac.eQualINF.controller.instances;

import es.upm.fi.epac.eQualINF.BBDD.DatabaseContext;
import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.PossibleValue;
import es.upm.fi.epac.eQualINF.service.instances.EvidenceInstanceManagementService;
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
public class EvidenceInstanceController {

    @Autowired
    private EvidenceInstanceManagementService evidenceInstanceManagementService;

    @GetMapping("/admin/evidence-instance")
    public ResponseEntity<ReqRes> getAllEvidenceInstances(@RequestParam String databaseName) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(evidenceInstanceManagementService.getAllEvidenceInstances());
        } finally {
            DatabaseContext.clear();
        }
    }

    @GetMapping("/admin/invalid-evidence-instance")
    public ResponseEntity<ReqRes> getInvalidEvidenceInstances(@RequestParam String databaseName) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(evidenceInstanceManagementService.getInvalidEvidenceInstances());
        } finally {
            DatabaseContext.clear();
        }
    }

    @GetMapping("/user/evidence-instance/{processId}")
    public ResponseEntity<ReqRes> getEvidenceInstancesByProcess(@RequestParam String databaseName, @PathVariable Integer processId) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(evidenceInstanceManagementService.getEvidenceInstancesByProcess(processId));
        } finally {
            DatabaseContext.clear();
        }
    }

    @GetMapping("/user/linked-evidence-instance/{processId}")
    public ResponseEntity<ReqRes> getLinkedEvidenceInstancesByProcess(@RequestParam String databaseName, @PathVariable Integer processId) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(evidenceInstanceManagementService.getLinkedEvidenceInstancesByProcess(processId));
        } finally {
            DatabaseContext.clear();
        }
    }

    @PutMapping("/user/evidence-file/{instanceId}")
    public ResponseEntity<ReqRes> uploadEvidenceFile(@RequestParam String databaseName,
                                                     @PathVariable Integer instanceId, @RequestParam("file") MultipartFile file) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(evidenceInstanceManagementService.upload(instanceId, file));
        } finally {
            DatabaseContext.clear();
        }
    }

    @PutMapping("/admin/evidence-instance/{instanceId}")
    public ResponseEntity<ReqRes> set_omission_reason(@RequestParam String databaseName, @PathVariable Integer instanceId,
                                                      @RequestParam String reason) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(evidenceInstanceManagementService.set_omission_reason(instanceId, reason));
        } finally {
            DatabaseContext.clear();
        }
    }

    @CrossOrigin(exposedHeaders = "Content-Disposition")
    @GetMapping("/user/evidence-file/{instanceId}")
    public ResponseEntity<?> download(@RequestParam String databaseName, @PathVariable Integer instanceId) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            ReqRes response = evidenceInstanceManagementService.download(instanceId);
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

    @PostMapping("/admin/evidence-instance")
    public ResponseEntity<ReqRes> createEvidenceInstancesForNewAttributeValues(@RequestParam String databaseName, @RequestBody List<PossibleValue> newValues) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(evidenceInstanceManagementService.createEvidenceInstancesForNewAttributeValues(newValues));
        } finally {
            DatabaseContext.clear();
        }
    }
}