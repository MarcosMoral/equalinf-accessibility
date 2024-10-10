package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.service.OriginManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class OriginController {

    @Autowired
    private OriginManagementService originManagementService;

    @GetMapping("/user/get-all-origins")
    public ResponseEntity<ReqRes> getAllOrigins() {
        return ResponseEntity.ok(originManagementService.getAllOrigins());
    }

}
