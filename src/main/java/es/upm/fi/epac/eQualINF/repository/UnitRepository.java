package es.upm.fi.epac.eQualINF.repository;

import es.upm.fi.epac.eQualINF.model.Unit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface UnitRepository extends JpaRepository<Unit, Integer> {
    @Query("SELECT u FROM Unit u WHERE u.responsible.id = :userId OR :userId IN (SELECT user.id FROM u.authorizedUsers user)")
    List<Unit> findAllByUser(@Param("userId") Integer userId);
}
