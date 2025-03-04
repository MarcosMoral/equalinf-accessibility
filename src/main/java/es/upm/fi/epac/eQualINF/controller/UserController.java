package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.BBDD.DatabaseContext;
import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.User;
import es.upm.fi.epac.eQualINF.service.UserManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

@RestController
public class UserController {

    @Autowired
    UserManagementService userManagementService;

    /**
     * Endpoint para registrar un nuevo usuario.
     *
     * @param registration Objeto {@link ReqRes} que contiene los datos de registro del usuario.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - El usuario registrado, código de estado 200 y mensaje de confirmación si el registro fue exitoso.
     * - Código de estado 409 y mensaje de error si el usuario ya existe.
     * - Código de estado 413 y mensaje de error si los datos son demasiado largos.
     * - Código de estado 500 y mensaje de error con detalles de la excepción si ocurre un error inesperado.
     */
    @PostMapping("/admin/register")
    public ResponseEntity<ReqRes> register(@RequestParam String databaseName, @RequestBody ReqRes registration) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(userManagementService.register(registration));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para iniciar sesión. Mira si el usuario existe en la ultima base de datos creada y si es así, inicia sesión.
     *
     * @param login Objeto {@link ReqRes} que contiene las credenciales del usuario (username y password).
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - Código de estado 200, mensaje de confirmación y token de autenticación si el inicio de
     * sesión fue exitoso.
     * - Código de estado 500 y mensaje de error si las credenciales son incorrectas o si ocurre otro error.
     */
    @PostMapping("/auth/login")
    public ResponseEntity<ReqRes> login(@RequestBody ReqRes login) {
        List<String> databaseNames = new ArrayList<>();
        try (Connection connection = DriverManager.getConnection("jdbc:mysql://localhost:3306", "admin", "asdf1234");
             Statement statement = connection.createStatement();
             ResultSet resultSet = statement.executeQuery("SHOW DATABASES")) {
            while (resultSet.next()) {
                if (resultSet.getString(1).startsWith("pac_db")) databaseNames.add(resultSet.getString(1));
            }
        } catch (SQLException e) {
            throw new RuntimeException(e);
        }
        DatabaseContext.setCurrentDatabase(databaseNames.get(databaseNames.size() - 1));
        try {
            return ResponseEntity.ok(userManagementService.login(login));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para refrescar el token de autenticación del usuario.
     *
     * @param req Objeto {@link ReqRes} que contiene la solicitud de refresco del token.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - Token refrescado, código de estado 200 y mensaje de confirmación si el token
     * fue refrescado exitosamente.
     * - Código de estado 500 y mensaje de error si ocurre algún error.
     */
    @PostMapping("/auth/refresh")
    public ResponseEntity<ReqRes> refreshToken(@RequestBody ReqRes req) {
        return ResponseEntity.ok(userManagementService.refreshToken(req));
    }

    /**
     * Endpoint para obtener todos los usuarios del sistema.
     *
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - Código de estado 200, mensaje de confirmación y lista de usuarios si la operación fue exitosa.
     * - Código de estado 404 y mensaje de error si no se encontraron usuarios.
     * - Código de estado 500 y mensaje de error con detalles de la excepción si ocurre un error inesperado.
     */
    @GetMapping("/admin/get-all-users")
    public ResponseEntity<ReqRes> getAllUsers(@RequestParam String databaseName) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(userManagementService.getAllUsers());
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para obtener un usuario específico por su ID.
     *
     * @param id ID del usuario a consultar.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - Código de estado 200, mensaje de confirmación y el usuario si se encontró.
     * - Código de estado 500 y mensaje de error con detalles de la excepción si ocurre un error inesperado.
     */
    @GetMapping("/admin/get-userById/{id}")
    public ResponseEntity<ReqRes> getUsersById(@RequestParam String databaseName, @PathVariable Integer id) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(userManagementService.getUsersById(id));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para actualizar los datos de un usuario existente.
     *
     * @param userId ID del usuario a actualizar.
     * @param reqres Objeto {@link User} que contiene los nuevos datos del usuario.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - Usuario actualizado, código de estado 200 y mensaje de confirmación si la actualización fue exitosa.
     * - Código de estado 404 y mensaje de error si no se encontró el usuario para actualizar.
     * - Código de estado 500 y mensaje de error con detalles de la excepción si ocurre un error inesperado.
     */
    @PutMapping("/admin/update/{userId}")
    public ResponseEntity<ReqRes> updateUser(@RequestParam String databaseName,
                                             @PathVariable Integer userId, @RequestBody User reqres) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(userManagementService.updateUser(userId, reqres));
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para obtener el perfil del usuario autenticado.
     *
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - Código de estado 200, mensaje de confirmación y datos del perfil si la operación fue exitosa.
     * - Código de estado 404 y mensaje de error si no se encontró el usuario.
     * - Código de estado 500 y mensaje de error con detalles de la excepción si ocurre un error inesperado.
     */
    @GetMapping("/user/get-profile")
    public ResponseEntity<ReqRes> getMyProfile(@RequestParam String databaseName) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String username = authentication.getName();
            ReqRes response = userManagementService.getMyInfo(username);
            return ResponseEntity.status(response.getStatusCode()).body(response);
        } finally {
            DatabaseContext.clear();
        }
    }

    /**
     * Endpoint para eliminar un usuario del sistema según su ID.
     *
     * @param userId ID del usuario a eliminar.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene:
     * - Código de estado 200 y mensaje de confirmación si la eliminación fue exitosa.
     * - Código de estado 404 y mensaje de error si no se encontró el usuario para eliminar.
     * - Código de estado 500 y mensaje de error con detalles de la excepción si ocurre un error inesperado.
     */
    @DeleteMapping("/admin/delete/{userId}")
    public ResponseEntity<ReqRes> deleteUser(@RequestParam String databaseName, @PathVariable Integer userId) {
        DatabaseContext.setCurrentDatabase(databaseName);
        try {
            return ResponseEntity.ok(userManagementService.deleteUser(userId));
        } finally {
            DatabaseContext.clear();
        }
    }
}