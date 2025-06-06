package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.BBDD.DatabaseContext;
import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.PossibleValue;
import es.upm.fi.epac.eQualINF.service.PossibleValueManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class PossibleValueController {

    @Autowired
    private PossibleValueManagementService possibleValueManagementService;

    /**
     * Endpoint para obtener todos los valores posibles en el sistema.
     *
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - Código de estado 200 y la lista de valores posibles si la operación fue exitosa.
     * - Código de estado 404 y mensaje de error si no se encontraron valores posibles.
     * - Código de estado 500 y mensaje de error con detalles de la excepción si ocurre un error inesperado.
     */
    @GetMapping("/user/get-all-possible-values")
    public ResponseEntity<ReqRes> getAllPossibleValues(@RequestParam String databaseName) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(possibleValueManagementService.getAllPossibleValues());
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para eliminar un valor posible específico según su ID.
     *
     * @param possibleValueId ID del valor posible a eliminar.
     * @return ResponseEntity con el objeto {@link ReqRes} que confirma la eliminación del valor posible.
     * - Código de estado 200 y mensaje de confirmación si la eliminación fue exitosa.
     * - Código de estado 404 y mensaje de error si no se encontró el valor posible para eliminar.
     * - Código de estado 500 y mensaje de error con detalles de la excepción si ocurre un error inesperado.
     */
    @DeleteMapping("/admin/delete-possible-value/{possibleValueId}")
    public ResponseEntity<ReqRes> deletePossibleValue(@RequestParam String databaseName, @PathVariable Integer possibleValueId) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(possibleValueManagementService.deletePossibleValue(possibleValueId));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para obtener un valor posible específico por su ID.
     *
     * @param id ID del valor posible a consultar.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene el valor posible solicitado.
     * - Código de estado 200 y los datos del valor posible si se encontró.
     * - Código de estado 404 y mensaje de error si no se encontró el valor posible.
     * - Código de estado 500 y mensaje de error con detalles de la excepción si ocurre un error inesperado.
     */
    @GetMapping("/admin/get-possible-valueById/{id}")
    public ResponseEntity<ReqRes> getPossibleValueById(@RequestParam String databaseName, @PathVariable Integer id) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(possibleValueManagementService.getPossibleValueById(id));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para actualizar un valor posible existente.
     *
     * @param possibleValueId ID del valor posible a actualizar.
     * @param reqres          Objeto {@link PossibleValue} que contiene los nuevos datos del valor posible.
     * @return ResponseEntity con el objeto {@link ReqRes} que confirma la actualización del valor posible.
     * - Código de estado 200 y mensaje de confirmación si la actualización fue exitosa.
     * - Código de estado 404 y mensaje de error si no se encontró el valor posible para actualizar.
     * - Código de estado 500 y mensaje de error con detalles de la excepción si ocurre un error inesperado.
     */
    @PutMapping("/admin/update-possible-value/{possibleValueId}")
    public ResponseEntity<ReqRes> updatePossibleValue(@RequestParam String databaseName,
                                                      @PathVariable Integer possibleValueId, @RequestBody PossibleValue reqres) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(possibleValueManagementService.updatePossibleValue(possibleValueId, reqres));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para añadir un nuevo valor posible al sistema.
     *
     * @param registration Objeto {@link ReqRes} que contiene los datos del valor posible a registrar.
     * @return ResponseEntity con el objeto {@link ReqRes} que confirma la creación del nuevo valor posible.
     * - Código de estado 200 y mensaje de confirmación si el registro fue exitoso.
     * - Código de estado 409 y mensaje de error si el valor posible ya existe.
     * - Código de estado 500 y mensaje de error con detalles de la excepción si ocurre un error inesperado.
     */
    @PostMapping("/admin/addPossibleValue")
    public ResponseEntity<ReqRes> addPossibleValue(@RequestParam String databaseName, @RequestBody ReqRes registration) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(possibleValueManagementService.addPossibleValue(registration));
        } finally {
            DatabaseContext.clear();
        }
    }
}