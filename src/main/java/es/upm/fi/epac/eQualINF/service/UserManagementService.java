package es.upm.fi.epac.eQualINF.service;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.dto.UserUnitDTO;
import es.upm.fi.epac.eQualINF.model.Unit;
import es.upm.fi.epac.eQualINF.model.User;
import es.upm.fi.epac.eQualINF.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class UserManagementService {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JWTUtils jwtUtils;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public ReqRes register(ReqRes registrationRequest) {
        ReqRes response = new ReqRes();
        try {
            User user = new User();
            user.setEmail(registrationRequest.getEmail());
            user.setPassword(passwordEncoder.encode(registrationRequest.getPassword()));
            user.setRole(registrationRequest.getRole());
            user.setUsername(registrationRequest.getUsername());
            User userResult = userRepository.save(user);
            if (userResult.getId() > 0) {
                response.setUser(userResult);
                response.setMessage("User registered successfully");
                response.setStatusCode(200);
            }

        } catch (DataIntegrityViolationException e) {
            String message = e.getMessage();
            // Verifica si la causa original del error es una violación de integridad de datos
            if (message != null && message.contains("Data too long for column")) {
                // Captura el caso específico de datos demasiado largos
                response.setStatusCode(413); // Payload Too Large
                response.setError("Nombre de usuario o email demasido largos");
            } else {
                // Caso de clave duplicada u otras violaciones de integridad
                response.setStatusCode(409); // Conflicto de duplicación
                response.setError("El usuario o la usuaria '" + registrationRequest.getUsername() + "' o el correo '"
                        + registrationRequest.getEmail() + "' ya existen.");
            }
        } catch (Exception e) {
            // Captura cualquier otra excepción
            response.setStatusCode(500);
            response.setError(e.getMessage());
        }
        return response;
    }

    public ReqRes login(ReqRes loginRequest) {
        ReqRes response = new ReqRes();
        try {
            authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(loginRequest.getUsername(), loginRequest.getPassword()));
            var user = userRepository.findByUsername(loginRequest.getUsername()).orElseThrow();
            var jwt = jwtUtils.generateToken(user);
            var refreshToken = jwtUtils.generateRefreshToken(new HashMap<>(), user);
            response.setStatusCode(200);
            response.setToken(jwt);
            response.setRefreshToken(refreshToken);
            response.setExpirationTime("24Hrs");
            response.setMessage("User logged in successfully");
            response.setRole(user.getRole());
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setError("Usuario o contraseña incorrectos.");
        }
        return response;
    }

    public ReqRes refreshToken(ReqRes refreshTokenRequest) {
        ReqRes response = new ReqRes();
        try {
            String username = jwtUtils.extractUsername(refreshTokenRequest.getToken());
            User users = userRepository.findByUsername(username).orElseThrow();
            if (jwtUtils.validateToken(refreshTokenRequest.getToken(), users)) {
                var jwt = jwtUtils.generateToken(users);
                response.setStatusCode(200);
                response.setToken(jwt);
                response.setRefreshToken(refreshTokenRequest.getToken());
                response.setExpirationTime("24Hr");
                response.setMessage("Successfully refreshed token");
            }
            response.setStatusCode(200);
            return response;

        } catch (Exception e) {
            response.setStatusCode(500);
            response.setError(e.getMessage());
            return response;
        }
    }


    public ReqRes getAllUsers() {
        ReqRes reqRes = new ReqRes();
        try {
            List<User> result = userRepository.findAll();
            if (!result.isEmpty()) {
                List<Object[]> unitsAuthorized = userRepository.findAllUsersWithUnits();
                List<Object[]> unitsResponsible = userRepository.findAllUsersWithResponsibilities();
                Map<Integer, UserUnitDTO> userMap = new HashMap<>();

                fillUserUnitDTO(unitsAuthorized, userMap);
                fillUserUnitDTO(unitsResponsible, userMap);

                reqRes.setUserUnits(new ArrayList<>(userMap.values()));
                reqRes.setUserList(result);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Get users successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Users not found");
            }
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
            return reqRes;
        }
    }

    private void fillUserUnitDTO(List<Object[]> unitsResponsible, Map<Integer, UserUnitDTO> userMap) {
        for (Object[] units : unitsResponsible) {
            Integer userId = (Integer) units[0];
            String username = (String) units[1];
            Integer unitId = (Integer) units[2];
            String unitName = (String) units[3];
            // Si el usuario no está en el mapa, inicializarlo
            if (!userMap.containsKey(userId)) {
                userMap.put(userId, new UserUnitDTO(userId, username, new ArrayList<>()));
            }
            // Agregar unidades a la lista correspondiente
            if (unitId != null) {
                userMap.get(userId).getUnits().add(new Unit(unitId, unitName));
            }
        }
    }

    public ReqRes getUsersById(Integer id) {
        ReqRes reqRes = new ReqRes();
        try {
            User usersById = userRepository.findById(id).orElseThrow(() -> new RuntimeException("User Not found"));
            reqRes.setUser(usersById);
            reqRes.setStatusCode(200);
            reqRes.setMessage("User with id '" + id + "' found successfully");
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError("Error occurred: " + e.getMessage());
        }
        return reqRes;
    }


    public ReqRes deleteUser(Integer userId) {
        ReqRes reqRes = new ReqRes();
        try {
            Optional<User> userOptional = userRepository.findById(userId);
            if (userOptional.isPresent()) {
                userRepository.deleteById(userId);
                reqRes.setStatusCode(200);
                reqRes.setMessage("User deleted successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("User not found for deletion");
            }
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError("Error occurred while deleting user: " + e.getMessage());
        }
        return reqRes;
    }

    public ReqRes updateUser(Integer userId, User updatedUser) {
        ReqRes reqRes = new ReqRes();
        try {
            Optional<User> userOptional = userRepository.findById(userId);
            if (userOptional.isPresent()) {
                User existingUser = userOptional.get();
                existingUser.setRole(updatedUser.getRole());
                User savedUser = userRepository.save(existingUser);
                reqRes.setUser(savedUser);
                reqRes.setStatusCode(200);
                reqRes.setMessage("User updated successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("User not found for update");
            }
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError("Error occurred while updating user: " + e.getMessage());
        }
        return reqRes;
    }


    public ReqRes getMyInfo(String username) {
        ReqRes reqRes = new ReqRes();
        try {
            Optional<User> userOptional = userRepository.findByUsername(username);
            if (userOptional.isPresent()) {
                reqRes.setUser(userOptional.get());
                reqRes.setStatusCode(200);
                reqRes.setMessage("successful");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("User not found for update");
            }

        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError("Error occurred while getting user info: " + e.getMessage());
        }
        return reqRes;

    }
}
