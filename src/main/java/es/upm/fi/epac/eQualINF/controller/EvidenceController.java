package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.BBDD.DatabaseContext;
import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.Evidence;
import es.upm.fi.epac.eQualINF.service.EvidenceManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class EvidenceController {

    @Autowired
    private EvidenceManagementService evidenceManagementService;

    /**
     * Endpoint para obtener todas las evidencias disponibles.
     *
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - Lista de todas las evidencias disponibles, código de estado 200
     * y mensaje de confirmación si las evidencias se obtuvieron correctamente.
     * - Código de estado 404 y mensaje de error si no se encontró ninguna evidencia.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @GetMapping("/admin/get-all-evidences")
    public ResponseEntity<ReqRes> getAllEvidences(@RequestParam String databaseName) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(evidenceManagementService.getAllEvidences());
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para eliminar una evidencia específica según su ID.
     *
     * @param evidenceId ID de la evidencia a eliminar.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - Código de estado 200 y mensaje de confirmación si la evidencia fue eliminada exitosamente.
     * - Código de estado 404 y mensaje de error si no se encontró la evidencia para eliminación.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @DeleteMapping("/admin/delete-evidence/{evidenceId}")
    public ResponseEntity<ReqRes> deleteEvidence(@RequestParam String databaseName, @PathVariable Integer evidenceId) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(evidenceManagementService.deleteEvidence(evidenceId));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para obtener una evidencia específica por su ID.
     *
     * @param id ID de la evidencia a obtener.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - La evidencia correspondiente al ID especificado, código de estado 200
     * y mensaje de confirmación si la evidencia fue encontrada correctamente.
     * - Código de estado 404 y mensaje de error si no se encontró la evidencia.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @GetMapping("/admin/get-evidenceById/{id}")
    public ResponseEntity<ReqRes> getEvidenceById(@RequestParam String databaseName, @PathVariable Integer id) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(evidenceManagementService.getEvidenceById(id));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para actualizar una evidencia existente.
     *
     * @param evidenceId ID de la evidencia a actualizar.
     * @param reqres     Objeto {@link Evidence} que contiene los nuevos datos de la evidencia.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - La evidencia actualizada, código de estado 200 y mensaje de confirmación si
     * la actualización fue exitosa.
     * - Código de estado 404 y mensaje de error si no se encontró la evidencia para actualizar.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @PutMapping("/admin/update-evidence/{evidenceId}")
    public ResponseEntity<ReqRes> updateEvidence(@RequestParam String databaseName,
                                                 @PathVariable Integer evidenceId, @RequestBody Evidence reqres) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(evidenceManagementService.updateEvidence(evidenceId, reqres));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para agregar una nueva evidencia.
     *
     * @param registration Objeto {@link ReqRes} que contiene los datos de la evidencia a agregar.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - La evidencia creada, código de estado 200 y mensaje de confirmación si
     * la evidencia fue creada exitosamente.
     * - Código de estado 409 y mensaje de error si hay un conflicto de duplicación de la codificación.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @PostMapping("/admin/addEvidence")
    public ResponseEntity<ReqRes> addEvidence(@RequestParam String databaseName, @RequestBody ReqRes registration) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(evidenceManagementService.addEvidence(registration));
        } finally {
            DatabaseContext.clear();
        }
    }
}
