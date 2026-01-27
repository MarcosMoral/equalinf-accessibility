package es.upm.fi.equalinf.saic.config;

import es.upm.fi.equalinf.saic.model.User;
import es.upm.fi.equalinf.saic.repository.UserRepository;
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
            superAdmin.setUsername("calidad");
            superAdmin.setPassword(passwordEncoder.encode("calidad"));
            superAdmin.setRole("Super-Administrador");
            userRepository.save(superAdmin);
        }
    }
}
