package es.upm.fi.epac.eQualINF.repository;
import es.upm.fi.epac.eQualINF.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.List;

@Repository
public interface UserRepository extends JpaRepository<User, Integer> {

    Optional<User> findByUsername(String username);
    @Query(value = "SELECT * FROM User u WHERE LOWER(CONVERT(u.username USING utf8)) COLLATE utf8_general_ci LIKE LOWER(CONVERT(CONCAT('%', :username, '%') USING utf8))", nativeQuery = true)
    List<User> findByUsernameFlexible(@Param("username") String username);

    @Query(value = "SELECT un.id AS unit_id, un.unit_name " +
            "FROM unit un " +
            "JOIN user_belongs_to_unit ubu ON un.id = ubu.unit_id " +
            "JOIN user u ON u.id = ubu.user_id " +
            "WHERE u.id = :userId", nativeQuery = true)
    List<Object[]> findUnitsByUserId(@Param("userId") Integer userId);

}
