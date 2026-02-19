package es.upm.fi.equalinf.saic.service;

import es.upm.fi.equalinf.saic.BBDD.DatabaseContext;
import es.upm.fi.equalinf.saic.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

@Service
public class UserService implements UserDetailsService {

    @Autowired
    private UserRepository userRepository;

    @Value("${spring.datasource.url}")
    private String url;

    @Value("${spring.datasource.username}")
    private String username;

    @Value("${spring.datasource.password}")
    private String password;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        DatabaseContext.setCurrentDatabase(getLastDataBase());
        try {
            return userRepository.findByUsername(username).orElseThrow();
        } finally {
            DatabaseContext.clear();
        }
    }

    public String getLastDataBase() {
        List<String> databaseNames = new ArrayList<>();
        try (Connection connection = DriverManager.getConnection(url, username, password);
             Statement statement = connection.createStatement();
             ResultSet resultSet = statement.executeQuery("SHOW DATABASES")) {
            while (resultSet.next()) {
                if (resultSet.getString(1).startsWith("equalinf_db")) databaseNames.add(resultSet.getString(1));
            }
        } catch (SQLException e) {
            throw new RuntimeException(e);
        }
        return databaseNames.get(databaseNames.size() - 1);
    }
}
