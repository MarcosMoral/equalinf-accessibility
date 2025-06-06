package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.BBDD.DatabaseContext;
import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.Unit;
import es.upm.fi.epac.eQualINF.service.UnitManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class UnitController {

    @Autowired
    UnitManagementService unitManagementService;

    /**
     * Endpoint para obtener todas las unidades existentes.
     *
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - Lista de todas las unidades disponibles, código de estado 200
     * y mensaje de confirmación si las unidades se obtuvieron correctamente.
     * - Código de estado 404 y mensaje de error si no se encontró ninguna unidad.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @GetMapping("/user/get-all-units")
    public ResponseEntity<ReqRes> getAllUnits(@RequestParam String databaseName) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(unitManagementService.getAllUnits());
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para eliminar una unidad específica según su ID.
     *
     * @param unitId ID de la unidad a eliminar.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - Código de estado 200 y mensaje de confirmación si la unidad fue eliminada exitosamente.
     * - Código de estado 404 y mensaje de error si no se encontró la unidad para eliminación.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @DeleteMapping("/admin/delete-unit/{unitId}")
    public ResponseEntity<ReqRes> deleteUnit(@RequestParam String databaseName, @PathVariable Integer unitId) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(unitManagementService.deleteUnit(unitId));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para obtener una unidad específica por su ID.
     *
     * @param id ID de la unidad solicitada.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - La unidad correspondiente al ID especificado, código de estado 200
     * y mensaje de confirmación si la unidad fue encontrada correctamente.
     * - Código de estado 404 y mensaje de error si no se encontró la unidad.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @GetMapping("/admin/get-unitById/{id}")
    public ResponseEntity<ReqRes> getUnitById(@RequestParam String databaseName, @PathVariable Integer id) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(unitManagementService.getUnitById(id));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para actualizar los datos de una unidad existente según su ID.
     *
     * @param unitId ID de la unidad a actualizar.
     * @param reqres Objeto {@link Unit} que contiene los nuevos datos de la unidad.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - La unidad actualizada, código de estado 200 y mensaje de confirmación si
     * la actualización fue exitosa.
     * - Código de estado 404 y mensaje de error si no se encontró la unidad para actualizar.
     * - Código de estado 409 y mensaje de error si ocurre un conflicto de duplicación.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @PutMapping("/admin/update-unit/{unitId}")
    public ResponseEntity<ReqRes> updateUnit(@RequestParam String databaseName,
                                             @PathVariable Integer unitId, @RequestBody Unit reqres) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(unitManagementService.updateUnit(unitId, reqres));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para agregar una nueva unidad.
     *
     * @param registration Objeto {@link ReqRes} que contiene los datos de la nueva unidad.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - La unidad creada, código de estado 200 y mensaje de confirmación si
     * la unidad fue creada exitosamente.
     * - Código de estado 409 y mensaje de error si hay un conflicto de duplicación de la unidad.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @PostMapping("/admin/addUnit")
    public ResponseEntity<ReqRes> addUnit(@RequestParam String databaseName, @RequestBody ReqRes registration) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(unitManagementService.addUnit(registration));
        } finally {
            DatabaseContext.clear();
        }
    }
}
