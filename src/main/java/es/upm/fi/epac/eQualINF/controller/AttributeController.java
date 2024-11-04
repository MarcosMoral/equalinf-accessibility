package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.dto.AttributeUsageStatus;
import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.Attribute;
import es.upm.fi.epac.eQualINF.service.AttributeManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class AttributeController {

    @Autowired
    private AttributeManagementService attributeManagementService;

    @GetMapping("/user/get-all-attributes")
    public ResponseEntity<ReqRes> getAllAttributes() {
        return ResponseEntity.ok(attributeManagementService.getAllAttributes());
    }

    @DeleteMapping("/admin/delete-attribute/{attributeId}")
    public ResponseEntity<ReqRes> deleteAttribute(@PathVariable Integer attributeId) {
        return ResponseEntity.ok(attributeManagementService.deleteAttribute(attributeId));
    }

    @GetMapping("/admin/get-attributeById/{id}")
    public ResponseEntity<ReqRes> getAttributeById(@PathVariable Integer id) {
        return ResponseEntity.ok(attributeManagementService.getAttributeById(id));
    }

    @PutMapping("/admin/update-attribute/{attributeId}")
    public ResponseEntity<ReqRes> updateAttribute(@PathVariable Integer attributeId, @RequestBody Attribute reqres) {
        return ResponseEntity.ok(attributeManagementService.updateAttribute(attributeId, reqres));
    }

    @PutMapping("/admin/update-all-attributes")
    public ResponseEntity<ReqRes> updateAttributeList(@RequestBody List<Attribute> attributeList) {
        return ResponseEntity.ok(attributeManagementService.updateAttributeList(attributeList));
    }

    @PostMapping("/admin/addAttribute")
    public ResponseEntity<ReqRes> addAttribute(@RequestBody ReqRes registration) {
        return ResponseEntity.ok(attributeManagementService.addAttribute(registration));
    }

    @GetMapping("/admin/attribute-usage-status/{attributeId}")
    public ResponseEntity<AttributeUsageStatus> getAttributeUsageStatus(@PathVariable Integer attributeId) {
        return ResponseEntity.ok(attributeManagementService.getAttributeUsageStatus(attributeId));
    }
}
