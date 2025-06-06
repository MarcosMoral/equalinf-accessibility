package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.BBDD.DatabaseContext;
import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.Indicator;
import es.upm.fi.epac.eQualINF.service.IndicatorManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class IndicatorController {

    @Autowired
    private IndicatorManagementService indicatorManagementService;

    /**
     * Endpoint para obtener todos los indicadores disponibles.
     *
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - Lista de todos los indicadores disponibles, código de estado 200
     * y mensaje de confirmación si los indicadores se obtuvieron correctamente.
     * - Código de estado 404 y mensaje de error si no se encontró ninguna lista de indicadores.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @GetMapping("/admin/get-all-indicators")
    public ResponseEntity<ReqRes> getAllIndicators(@RequestParam String databaseName) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(indicatorManagementService.getAllIndicators());
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para eliminar un indicador específico según su ID.
     *
     * @param indicatorId ID del indicador a eliminar.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - Código de estado 200 y mensaje de confirmación si el indicador fue eliminado exitosamente.
     * - Código de estado 404 y mensaje de error si no se encontró el indicador para eliminación.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @DeleteMapping("/admin/delete-indicator/{indicatorId}")
    public ResponseEntity<ReqRes> deleteIndicator(@RequestParam String databaseName, @PathVariable Integer indicatorId) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(indicatorManagementService.deleteIndicator(indicatorId));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para obtener un indicador específico por su ID.
     *
     * @param id ID del indicador a obtener.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - El indicador correspondiente al ID especificado, código de estado 200
     * y mensaje de confirmación si el indicador fue encontrado correctamente.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier tipo de error durante la operación.
     */
    @GetMapping("/admin/get-indicatorById/{id}")
    public ResponseEntity<ReqRes> getIndicatorById(@RequestParam String databaseName, @PathVariable Integer id) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(indicatorManagementService.getIndicatorById(id));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para actualizar los datos de un indicador existente.
     *
     * @param indicatorId ID del indicador a actualizar.
     * @param reqres      Objeto {@link Indicator} que contiene los nuevos datos del indicador.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - El indicador actualizado, código de estado 200 y mensaje de confirmación si
     * la actualización fue exitosa.
     * - Código de estado 404 y mensaje de error si no se encontró el indicador para actualizar.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @PutMapping("/admin/update-indicator/{indicatorId}")
    public ResponseEntity<ReqRes> updateIndicator(@RequestParam String databaseName,
                                                  @PathVariable Integer indicatorId, @RequestBody Indicator reqres) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(indicatorManagementService.updateIndicator(indicatorId, reqres));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para agregar un nuevo indicador.
     *
     * @param registration Objeto {@link ReqRes} que contiene los datos del indicador a agregar.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - El indicador creado, código de estado 200 y mensaje de confirmación si
     * el indicador fue creado exitosamente.
     * - Código de estado 409 y mensaje de error si hay un conflicto de duplicación de la codificación.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @PostMapping("/admin/addIndicator")
    public ResponseEntity<ReqRes> addIndicator(@RequestParam String databaseName, @RequestBody ReqRes registration) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(indicatorManagementService.addIndicator(registration));
        } finally {
            DatabaseContext.clear();
        }
    }
}
