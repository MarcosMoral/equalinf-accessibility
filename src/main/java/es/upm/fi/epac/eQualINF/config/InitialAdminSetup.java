package es.upm.fi.epac.eQualINF.config;

import es.upm.fi.epac.eQualINF.model.User;
import es.upm.fi.epac.eQualINF.repository.UserRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class InitialAdminSetup {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostConstruct
    public void initializeAdmin() {
        if (userRepository.countSuperAdmins() == 0) {
            User superAdmin = new User();
            superAdmin.setEmail("calidad@upm.es");
            superAdmin.setUsername("Calidad");
            superAdmin.setPassword(passwordEncoder.encode("defaultPassword123"));
            superAdmin.setRole("Super-Administrador");
            userRepository.save(superAdmin);
            System.out.println("Admin user created with default credentials.");
        }
    }
}