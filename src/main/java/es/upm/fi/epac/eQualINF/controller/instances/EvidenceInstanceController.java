package es.upm.fi.epac.eQualINF.controller.instances;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.service.instances.EvidenceInstanceManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.Paths;
import java.util.Map;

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

    @PostMapping("/user/upload-evidence-file/{instanceId}")
    public ResponseEntity<ReqRes> uploadEvidenceFile(@PathVariable Integer instanceId, @RequestParam("file") MultipartFile file) {
        return ResponseEntity.ok(evidenceInstanceManagementService.upload(instanceId, file));
    }

    @PostMapping("/user/valid-evidence-file/{instanceId}")
    public ResponseEntity<ReqRes> validEvidenceFile(@PathVariable Integer instanceId) {
        return ResponseEntity.ok(evidenceInstanceManagementService.stillValid(instanceId));
    }

    @CrossOrigin(exposedHeaders = "Content-Disposition")
    @GetMapping("/user/download-evidence-file/{instanceId}")
    public ResponseEntity<?> download(@PathVariable Integer instanceId) {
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
    }
}