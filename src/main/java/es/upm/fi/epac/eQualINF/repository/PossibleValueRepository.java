package es.upm.fi.epac.eQualINF.repository;

import es.upm.fi.epac.eQualINF.model.PossibleValue;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PossibleValueRepository extends JpaRepository<PossibleValue, Integer> {

    @Query("SELECT pv FROM PossibleValue pv WHERE pv.attribute.id = :attributeId")
    List<PossibleValue> findAllPossibleValuesByAttribute(@Param("attributeId") Integer attributeId);
}