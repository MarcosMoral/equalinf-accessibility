package es.upm.fi.equalinf.saic.repository;

import es.upm.fi.equalinf.saic.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.List;

@Repository
public interface UserRepository extends JpaRepository<User, Integer> {

    /**
     * Busca un usuario por su nombre de usuario.
     *
     * @param username Nombre de usuario a buscar.
     * @return Optional que contiene el usuario si es encontrado, o vacío si no existe.
     */
    Optional<User> findByUsername(String username);

    /**
     * Realiza una consulta nativa para obtener todos los usuarios junto con sus unidades.
     * La consulta hace un LEFT JOIN entre las tablas `user`, `user_belongs_to_unit`, y `unit`.
     *
     * @return Lista de objetos donde cada elemento contiene el ID del usuario,
     * el ID de la unidad y el nombre de la unidad correspondiente.
     */
    @Query(value = """
            SELECT 
                u.id AS user_id,
                un.id AS unit_id,
                un.unit_name
            FROM user u
            LEFT JOIN user_belongs_to_unit ubu ON u.id = ubu.user_id
            LEFT JOIN unit un ON un.id = ubu.unit_id
            """, nativeQuery = true)
    List<Object[]> findAllUsersWithUnits();

    /**
     * Realiza una consulta nativa para obtener todos los usuarios junto con las unidades
     * por las que son responsables. La consulta hace un LEFT JOIN entre las tablas `user` y `unit`.
     *
     * @return Lista de objetos donde cada elemento contiene el ID del usuario,
     * el ID de la unidad por la que es responsable, y el nombre de la unidad correspondiente.
     */
    @Query(value = """
            SELECT 
                u.id AS user_id,
                r.id AS responsible_unit_id,
                r.unit_name AS responsible_unit_name
            FROM user u
            LEFT JOIN unit r ON r.responsible_id = u.id
            """, nativeQuery = true)
    List<Object[]> findAllUsersWithResponsibilities();

    @Query("SELECT COUNT(u) FROM User u WHERE u.role = 'Super-Administrador'")
    long countSuperAdmins();
}
