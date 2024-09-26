package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.Unit;
import es.upm.fi.epac.eQualINF.service.UnitManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
public class UnitController {

    @Autowired
    UnitManagementService unitManagementService;

    /**
     * Endpoint para obtener todas las unidades existentes.
     *
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene todas las unidades.
     */
    @GetMapping("/user/get-all-units")
    public ResponseEntity<ReqRes> getAllUnits() {
        return ResponseEntity.ok(unitManagementService.getAllUnits());
    }

    /**
     * Endpoint para eliminar una unidad específica según su ID.
     *
     * @param unitId ID de la unidad a eliminar.
     * @return ResponseEntity con el objeto {@link ReqRes} que confirma la eliminación.
     */
    @DeleteMapping("/admin/delete-unit/{unitId}")
    public ResponseEntity<ReqRes> deleteUnit(@PathVariable Integer unitId) {
        return ResponseEntity.ok(unitManagementService.deleteUnit(unitId));
    }

    /**
     * Endpoint para obtener una unidad específica por su ID.
     *
     * @param id ID de la unidad solicitada.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene la unidad solicitada.
     */
    @GetMapping("/admin/get-unitById/{id}")
    public ResponseEntity<ReqRes> getUnitById(@PathVariable Integer id) {
        return ResponseEntity.ok(unitManagementService.getUnitById(id));
    }

    /**
     * Endpoint para actualizar los datos de una unidad existente según su ID.
     *
     * @param unitId ID de la unidad a actualizar.
     * @param reqres Objeto {@link Unit} que contiene los nuevos datos de la unidad.
     * @return ResponseEntity con el objeto {@link ReqRes} que confirma la actualización.
     */
    @PutMapping("/admin/update-unit/{unitId}")
    public ResponseEntity<ReqRes> updateUnit(@PathVariable Integer unitId, @RequestBody Unit reqres) {
        return ResponseEntity.ok(unitManagementService.updateUnit(unitId, reqres));
    }

    /**
     * Endpoint para agregar una nueva unidad.
     *
     * @param registration Objeto {@link ReqRes} que contiene los datos de la nueva unidad.
     * @return ResponseEntity con el objeto {@link ReqRes} que confirma la creación de la unidad.
     */
    @PostMapping("/admin/addUnit")
    public ResponseEntity<ReqRes> addUnit(@RequestBody ReqRes registration) {
        return ResponseEntity.ok(unitManagementService.addUnit(registration));
    }
}
