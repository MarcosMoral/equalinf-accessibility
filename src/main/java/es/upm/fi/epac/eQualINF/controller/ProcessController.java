package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.Process;
import es.upm.fi.epac.eQualINF.service.ProcessManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
public class ProcessController {

    @Autowired
    private ProcessManagementService processManagementService;

    @GetMapping("/user/get-all-processes")
    public ResponseEntity<ReqRes> getAllProcesses() {
        return ResponseEntity.ok(processManagementService.getAllProcesses());
    }

    @DeleteMapping("/admin/delete-process/{processId}")
    public ResponseEntity<ReqRes> deleteProcess(@PathVariable Integer processId) {
        return ResponseEntity.ok(processManagementService.deleteProcess(processId));
    }

    @GetMapping("/admin/get-processById/{id}")
    public ResponseEntity<ReqRes> getProcessById(@PathVariable Integer id) {
        return ResponseEntity.ok(processManagementService.getProcessById(id));
    }

    @PutMapping("/admin/update-process/{processId}")
    public ResponseEntity<ReqRes> updateProcess(@PathVariable Integer processId, @RequestBody Process reqres) {
        return ResponseEntity.ok(processManagementService.updateProcess(processId, reqres));
    }

    @PostMapping("/admin/addProcess")
    public ResponseEntity<ReqRes> addProcess(@RequestBody ReqRes registration) {
        return ResponseEntity.ok(processManagementService.addProcess(registration));
    }
}