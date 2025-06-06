package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.BBDD.DatabaseContext;
import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.Document;
import es.upm.fi.epac.eQualINF.service.DocumentManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class DocumentController {

    @Autowired
    private DocumentManagementService documentManagementService;

    /**
     * Endpoint para obtener todos los documentos disponibles.
     *
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - Lista de todos los documentos disponibles, código de estado 200
     * y mensaje de confirmación si los documentos se obtuvieron correctamente.
     * - Código de estado 404 y mensaje de error si no se encontró ningún documento.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @GetMapping("/admin/get-all-documents")
    public ResponseEntity<ReqRes> getAllDocuments(@RequestParam String databaseName) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(documentManagementService.getAllDocuments());
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para eliminar un documento específico según su ID.
     *
     * @param documentId ID del documento a eliminar.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - Código de estado 200 y mensaje de confirmación si el documento fue eliminado exitosamente.
     * - Código de estado 404 y mensaje de error si no se encontró el documento para eliminación.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @DeleteMapping("/admin/delete-document/{documentId}")
    public ResponseEntity<ReqRes> deleteDocument(@RequestParam String databaseName, @PathVariable Integer documentId) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(documentManagementService.deleteDocument(documentId));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para obtener un documento específico por su ID.
     *
     * @param id ID del documento a obtener.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - El documento correspondiente al ID especificado, código de estado 200
     * y mensaje de confirmación si el documento fue encontrado correctamente.
     * - Código de estado 404 y mensaje de error si no se encontró el documento.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @GetMapping("/admin/get-documentById/{id}")
    public ResponseEntity<ReqRes> getDocumentById(@RequestParam String databaseName, @PathVariable Integer id) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(documentManagementService.getDocumentById(id));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para actualizar un documento existente.
     *
     * @param documentId ID del documento a actualizar.
     * @param reqres     Objeto {@link Document} que contiene los nuevos datos del documento.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - El documento actualizado, código de estado 200 y mensaje de confirmación si
     * la actualización fue exitosa.
     * - Código de estado 404 y mensaje de error si no se encontró el documento para actualizar.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @PutMapping("/admin/update-document/{documentId}")
    public ResponseEntity<ReqRes> updateDocument(@RequestParam String databaseName,
                                                 @PathVariable Integer documentId, @RequestBody Document reqres) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(documentManagementService.updateDocument(documentId, reqres));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para agregar un nuevo documento.
     *
     * @param registration Objeto {@link ReqRes} que contiene los datos del documento a agregar.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - El documento creado, código de estado 200 y mensaje de confirmación si
     * el documento fue creado exitosamente.
     * - Código de estado 409 y mensaje de error si hay un conflicto de duplicación de la codificación.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @PostMapping("/admin/addDocument")
    public ResponseEntity<ReqRes> addDocument(@RequestParam String databaseName, @RequestBody ReqRes registration) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(documentManagementService.addDocument(registration));
        } finally {
            DatabaseContext.clear();
        }
    }
}
