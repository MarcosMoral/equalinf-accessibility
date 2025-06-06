package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.BBDD.DatabaseContext;
import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.service.OriginManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class OriginController {

    @Autowired
    private OriginManagementService originManagementService;

    /**
     * Endpoint para obtener todos los orígenes de datos disponibles.
     *
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - Lista de todos los orígenes disponibles, código de estado 200
     * y mensaje de confirmación si los orígenes se obtuvieron correctamente.
     * - Código de estado 404 y mensaje de error si no se encontró ninguna lista de orígenes.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @GetMapping("/user/get-all-origins")
    public ResponseEntity<ReqRes> getAllOrigins(@RequestParam String databaseName) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(originManagementService.getAllOrigins());
        } finally {
            DatabaseContext.clear();
        }
    }
}
