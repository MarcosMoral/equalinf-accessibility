package es.upm.fi.epac.eQualINF.repository;

import es.upm.fi.epac.eQualINF.model.PossibleValue;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PossibleValueRepository extends JpaRepository<PossibleValue, Integer> {
}