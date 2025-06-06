package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.BBDD.DatabaseContext;
import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.IndicatorGroup;
import es.upm.fi.epac.eQualINF.service.IndicatorGroupManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class IndicatorGroupController {

    @Autowired
    private IndicatorGroupManagementService indicatorGroupManagementService;

    /**
     * Endpoint para obtener todos los grupos de indicadores disponibles.
     *
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - Lista de todos los grupos de indicadores disponibles, código de estado 200
     * y mensaje de confirmación si los grupos se obtuvieron correctamente.
     * - Código de estado 404 y mensaje de error si no se encontró ninguna lista de grupos de indicadores.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @GetMapping("/admin/get-all-indicatorGroups")
    public ResponseEntity<ReqRes> getAllIndicatorGroups(@RequestParam String databaseName) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(indicatorGroupManagementService.getAllIndicatorGroups());
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para eliminar un grupo de indicadores específico según su ID.
     *
     * @param indicatorGroupId ID del grupo de indicadores a eliminar.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - Código de estado 200 y mensaje de confirmación si el grupo de indicadores fue eliminado exitosamente.
     * - Código de estado 404 y mensaje de error si no se encontró el grupo de indicadores para eliminación.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @DeleteMapping("/admin/delete-indicatorGroup/{indicatorGroupId}")
    public ResponseEntity<ReqRes> deleteIndicatorGroup(@RequestParam String databaseName, @PathVariable Integer indicatorGroupId) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(indicatorGroupManagementService.deleteIndicatorGroup(indicatorGroupId));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para obtener un grupo de indicadores específico por su ID.
     *
     * @param id ID del grupo de indicadores a obtener.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - El grupo de indicadores correspondiente al ID especificado, código de estado 200
     * y mensaje de confirmación si el grupo de indicadores fue encontrado correctamente.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier tipo de error durante la operación.
     */
    @GetMapping("/admin/get-indicatorGroupById/{id}")
    public ResponseEntity<ReqRes> getIndicatorGroupById(@RequestParam String databaseName, @PathVariable Integer id) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(indicatorGroupManagementService.getIndicatorGroupById(id));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para actualizar los datos de un grupo de indicadores existente.
     *
     * @param indicatorGroupId ID del grupo de indicadores a actualizar.
     * @param reqres           Objeto {@link IndicatorGroup} que contiene los nuevos datos del grupo de indicadores.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - El grupo de indicadores actualizado, código de estado 200 y mensaje de confirmación si
     * la actualización fue exitosa.
     * - Código de estado 404 y mensaje de error si no se encontró el grupo de indicadores para actualizar.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @PutMapping("/admin/update-indicatorGroup/{indicatorGroupId}")
    public ResponseEntity<ReqRes> updateIndicatorGroup(@RequestParam String databaseName,
                                                       @PathVariable Integer indicatorGroupId, @RequestBody IndicatorGroup reqres) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(indicatorGroupManagementService.updateIndicatorGroup(indicatorGroupId, reqres));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para agregar un nuevo grupo de indicadores.
     *
     * @param registration Objeto {@link ReqRes} que contiene los datos del grupo de indicadores a agregar.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - El grupo de indicadores creado, código de estado 200 y mensaje de confirmación si
     * el grupo de indicadores fue creado exitosamente.
     * - Código de estado 409 y mensaje de error si hay un conflicto de duplicación de la codificación.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @PostMapping("/admin/addIndicatorGroup")
    public ResponseEntity<ReqRes> addIndicatorGroup(@RequestParam String databaseName, @RequestBody ReqRes registration) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(indicatorGroupManagementService.addIndicatorGroup(registration));
        } finally {
            DatabaseContext.clear();
        }
    }
}
