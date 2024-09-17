package es.upm.fi.epac.eQualINF.repository;

import es.upm.fi.epac.eQualINF.model.Unit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface UnitRepository extends JpaRepository<Unit, Integer> {

    @Query(value = "SELECT * FROM Unit u WHERE LOWER(CONVERT(u.unit_name USING utf8)) COLLATE utf8_general_ci LIKE LOWER(CONVERT(CONCAT('%', :unit_name, '%') USING utf8))", nativeQuery = true)
    List<Unit> findByNameFlexible(@Param("unit_name") String unit_name);
}
