package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.BBDD.DatabaseContext;
import es.upm.fi.epac.eQualINF.dto.AttributeUsageStatus;
import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.Attribute;
import es.upm.fi.epac.eQualINF.service.AttributeManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class AttributeController {

    @Autowired
    private AttributeManagementService attributeManagementService;

    /**
     * Endpoint para obtener todos los atributos en el sistema.
     *
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - Código de estado 200 y la lista de atributos si la operación fue exitosa.
     * - Código de estado 404 y mensaje de error si no se encontraron atributos.
     * - Código de estado 500 y mensaje de error con detalles de la excepción si ocurre un error inesperado.
     */
    @GetMapping("/user/get-all-attributes")
    public ResponseEntity<ReqRes> getAllAttributes(@RequestParam String databaseName) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(attributeManagementService.getAllAttributes());
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para eliminar un atributo específico según su ID.
     *
     * @param attributeId ID del atributo a eliminar.
     * @return ResponseEntity con el objeto {@link ReqRes} que confirma la eliminación del atributo.
     * - Código de estado 200 y mensaje de confirmación si la eliminación fue exitosa.
     * - Código de estado 404 y mensaje de error si no se encontró el atributo para eliminar.
     * - Código de estado 500 y mensaje de error con detalles de la excepción si ocurre un error inesperado.
     */
    @DeleteMapping("/admin/delete-attribute/{attributeId}")
    public ResponseEntity<ReqRes> deleteAttribute(@RequestParam String databaseName, @PathVariable Integer attributeId) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(attributeManagementService.deleteAttribute(attributeId));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para obtener un atributo específico por su ID.
     *
     * @param id ID del atributo a consultar.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene el atributo solicitado.
     * - Código de estado 200 y los datos del atributo si se encontró.
     * - Código de estado 404 y mensaje de error si no se encontró el atributo.
     * - Código de estado 500 y mensaje de error con detalles de la excepción si ocurre un error inesperado.
     */
    @GetMapping("/admin/get-attributeById/{id}")
    public ResponseEntity<ReqRes> getAttributeById(@RequestParam String databaseName, @PathVariable Integer id) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(attributeManagementService.getAttributeById(id));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para actualizar un atributo específico.
     *
     * @param attributeId ID del atributo a actualizar.
     * @param reqres      Objeto {@link Attribute} que contiene los nuevos datos del atributo.
     * @return ResponseEntity con el objeto {@link ReqRes} que confirma la actualización del atributo.
     * - Código de estado 200 y mensaje de confirmación si la actualización fue exitosa.
     * - Código de estado 404 y mensaje de error si no se encontró el atributo para actualizar.
     * - Código de estado 500 y mensaje de error con detalles de la excepción si ocurre un error inesperado.
     */
    @PutMapping("/admin/update-attribute/{attributeId}")
    public ResponseEntity<ReqRes> updateAttribute(@RequestParam String databaseName,
                                                  @PathVariable Integer attributeId, @RequestBody Attribute reqres) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(attributeManagementService.updateAttribute(attributeId, reqres));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para actualizar una lista de atributos.
     *
     * @param attributeList Lista de objetos {@link Attribute} con los datos actualizados de cada atributo.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene el resultado de la operación.
     * - Código de estado 200 y mensaje de confirmación si todos los atributos fueron actualizados exitosamente.
     * - Código de estado 207 y mensaje parcial si algunos atributos no pudieron ser actualizados.
     * - Código de estado 500 y mensaje de error con detalles de la excepción si ocurre un error inesperado.
     */
    @PutMapping("/admin/update-all-attributes")
    public ResponseEntity<ReqRes> updateAttributeList(@RequestParam String databaseName, @RequestBody List<Attribute> attributeList) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(attributeManagementService.updateAttributeList(attributeList));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para añadir un nuevo atributo al sistema.
     *
     * @param registration Objeto {@link ReqRes} que contiene los datos del atributo a registrar.
     * @return ResponseEntity con el objeto {@link ReqRes} que confirma la creación del nuevo atributo.
     * - Código de estado 200 y mensaje de confirmación si el registro fue exitoso.
     * - Código de estado 409 y mensaje de error si ya existe un atributo con la misma codificación.
     * - Código de estado 500 y mensaje de error con detalles de la excepción si ocurre un error inesperado.
     */
    @PostMapping("/admin/addAttribute")
    public ResponseEntity<ReqRes> addAttribute(@RequestParam String databaseName, @RequestBody ReqRes registration) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(attributeManagementService.addAttribute(registration));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para verificar el estado de uso de un atributo en diferentes contextos del sistema.
     *
     * @param attributeId ID del atributo a verificar.
     * @return ResponseEntity con el objeto {@link AttributeUsageStatus} que indica si el atributo está en uso en documentos, evidencia o grupos de indicadores.
     */
    @GetMapping("/admin/attribute-usage-status/{attributeId}")
    public ResponseEntity<AttributeUsageStatus> getAttributeUsageStatus(@RequestParam String databaseName, @PathVariable Integer attributeId) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(attributeManagementService.getAttributeUsageStatus(attributeId));
        } finally {
            DatabaseContext.clear();
        }
    }
}
