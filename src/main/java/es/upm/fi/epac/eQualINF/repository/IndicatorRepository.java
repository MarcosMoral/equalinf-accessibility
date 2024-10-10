package es.upm.fi.epac.eQualINF.repository;

import es.upm.fi.epac.eQualINF.model.Indicator;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface IndicatorRepository extends JpaRepository<Indicator, Integer> {
}
