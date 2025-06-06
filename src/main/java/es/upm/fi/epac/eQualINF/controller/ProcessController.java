package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.BBDD.DatabaseContext;
import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.Process;
import es.upm.fi.epac.eQualINF.service.ProcessManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class ProcessController {

    @Autowired
    private ProcessManagementService processManagementService;

    /**
     * Endpoint para obtener todos los procesos disponibles.
     *
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - Lista de todos los procesos disponibles, código de estado 200
     * y mensaje de confirmación si los procesos se obtuvieron correctamente.
     * - Código de estado 404 y mensaje de error si no se encontró ninguna lista de procesos.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @GetMapping("/admin/get-all-processes")
    public ResponseEntity<ReqRes> getAllProcesses(@RequestParam String databaseName) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(processManagementService.getAllProcesses());
        } finally {
            DatabaseContext.clear();
        }
    }

    @GetMapping("/user/get-My-processes")
    public ResponseEntity<ReqRes> getMyProcesses(@RequestParam String databaseName) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String username = authentication.getName();
            return ResponseEntity.ok(processManagementService.getMyProcesses(username));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para eliminar un proceso específico según su ID.
     *
     * @param processId ID del proceso a eliminar.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - Código de estado 200 y mensaje de confirmación si el proceso fue eliminado exitosamente.
     * - Código de estado 404 y mensaje de error si no se encontró el proceso para eliminar.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @DeleteMapping("/admin/delete-process/{processId}")
    public ResponseEntity<ReqRes> deleteProcess(@RequestParam String databaseName, @PathVariable Integer processId) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(processManagementService.deleteProcess(processId));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para obtener un proceso específico por su ID.
     *
     * @param id ID del proceso a obtener.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - El proceso correspondiente al ID especificado, código de estado 200
     * y mensaje de confirmación si el proceso fue encontrado correctamente.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier tipo de error durante la operación.
     */
    @GetMapping("/admin/get-processById/{id}")
    public ResponseEntity<ReqRes> getProcessById(@RequestParam String databaseName, @PathVariable Integer id) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(processManagementService.getProcessById(id));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para obtener un proceso específico por su codificación.
     *
     * @param reqres Proceoso que contiene la codificación para checkear.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - Código de estado 200 y mensaje de confirmación si el proceso fue encontrado correctamente.
     * - Código de estado 404 y mensaje de error si no se encontró el proceso con la codificación especificada.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier tipo de error durante la operación.
     */
    @PostMapping("/admin/get-processByCoding")
    public ResponseEntity<ReqRes> checkCoding(@RequestParam String databaseName, @RequestBody Process reqres) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(processManagementService.checkCoding(reqres.getCoding()));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para actualizar un proceso existente.
     *
     * @param processId ID del proceso a actualizar.
     * @param reqres    Objeto {@link Process} que contiene los nuevos datos del proceso.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - El proceso actualizado, código de estado 200 y mensaje de confirmación si
     * la actualización fue exitosa.
     * - Código de estado 404 y mensaje de error si no se encontró el proceso para actualizar.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @PutMapping("/admin/update-process/{processId}")
    public ResponseEntity<ReqRes> updateProcess(@RequestParam String databaseName,
                                                @PathVariable Integer processId, @RequestBody Process reqres) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(processManagementService.updateProcess(processId, reqres));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para agregar un nuevo proceso.
     *
     * @param registration Objeto {@link ReqRes} que contiene los datos del proceso a agregar.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - El proceso creado, código de estado 200 y mensaje de confirmación si
     * el proceso fue creado exitosamente.
     * - Código de estado 404 y mensaje de error si no se encontró el proceso padre
     * en el caso de un subproceso.
     * - Código de estado 409 y mensaje de error si hay un conflicto de duplicación
     * de la codificación.
     * - Código de estado 500 y mensaje de error con los detalles de la excepción
     * si ocurre cualquier otro tipo de error durante la operación.
     */
    @PostMapping("/admin/addProcess")
    public ResponseEntity<ReqRes> addProcess(@RequestParam String databaseName, @RequestBody ReqRes registration) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(processManagementService.addProcess(registration));
        } finally {
            DatabaseContext.clear();
        }
    }

    @PutMapping("/admin/set-hidden")
    public ResponseEntity<ReqRes> setHidden(@RequestParam String databaseName, @RequestBody List<Integer> processIds) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(processManagementService.setHidden(processIds));
        } finally {
            DatabaseContext.clear();
        }
    }
}