package es.upm.fi.epac.eQualINF.controller;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.User;
import es.upm.fi.epac.eQualINF.service.UserManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
public class UserController {

    @Autowired
    UserManagementService userManagementService;

    /**
     * Endpoint para registrar un nuevo usuario.
     *
     * @param registration Objeto {@link ReqRes} que contiene los datos de registro del usuario.
     * @return ResponseEntity con el objeto {@link ReqRes} que confirma el registro del usuario.
     */
    @PostMapping("/auth/register")
    public ResponseEntity<ReqRes> register(@RequestBody ReqRes registration) {
        return ResponseEntity.ok(userManagementService.register(registration));
    }

    /**
     * Endpoint para iniciar sesión.
     *
     * @param login Objeto {@link ReqRes} que contiene las credenciales del usuario (username y password).
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene el resultado del inicio de sesión.
     */
    @PostMapping("/auth/login")
    public ResponseEntity<ReqRes> login(@RequestBody ReqRes login) {
        return ResponseEntity.ok(userManagementService.login(login));
    }

    /**
     * Endpoint para refrescar el token de autenticación del usuario.
     *
     * @param req Objeto {@link ReqRes} que contiene la solicitud de refresco del token.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene el nuevo token.
     */
    @PostMapping("/auth/refresh")
    public ResponseEntity<ReqRes> refreshToken(@RequestBody ReqRes req) {
        return ResponseEntity.ok(userManagementService.refreshToken(req));
    }

    /**
     * Endpoint para obtener todos los usuarios del sistema.
     *
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene la lista de usuarios.
     */
    @GetMapping("/admin/get-all-users")
    public ResponseEntity<ReqRes> getAllUsers() {
        return ResponseEntity.ok(userManagementService.getAllUsers());
    }

    /**
     * Endpoint para obtener un usuario específico por su ID.
     *
     * @param id ID del usuario a consultar.
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene los datos del usuario solicitado.
     */
    @GetMapping("/admin/get-userById/{id}")
    public ResponseEntity<ReqRes> getUsersById(@PathVariable Integer id) {
        return ResponseEntity.ok(userManagementService.getUsersById(id));
    }

    /**
     * Endpoint para actualizar los datos de un usuario existente.
     *
     * @param userId ID del usuario a actualizar.
     * @param reqres Objeto {@link User} que contiene los nuevos datos del usuario.
     * @return ResponseEntity con el objeto {@link ReqRes} que confirma la actualización del usuario.
     */
    @PutMapping("/admin/update/{userId}")
    public ResponseEntity<ReqRes> updateUser(@PathVariable Integer userId, @RequestBody User reqres) {
        return ResponseEntity.ok(userManagementService.updateUser(userId, reqres));
    }

    /**
     * Endpoint para obtener el perfil del usuario autenticado.
     *
     * @return ResponseEntity con el objeto {@link ReqRes} que contiene la información del perfil del usuario.
     */
    @GetMapping("/user/get-profile")
    public ResponseEntity<ReqRes> getMyProfile() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        ReqRes response = userManagementService.getMyInfo(username);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    /**
     * Endpoint para eliminar un usuario del sistema según su ID.
     *
     * @param userId ID del usuario a eliminar.
     * @return ResponseEntity con el objeto {@link ReqRes} que confirma la eliminación del usuario.
     */
    @DeleteMapping("/admin/delete/{userId}")
    public ResponseEntity<ReqRes> deleteUser(@PathVariable Integer userId) {
        return ResponseEntity.ok(userManagementService.deleteUser(userId));
    }
}
