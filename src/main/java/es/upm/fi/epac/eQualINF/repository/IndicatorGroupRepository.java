package es.upm.fi.epac.eQualINF.repository;

import es.upm.fi.epac.eQualINF.model.IndicatorGroup;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface IndicatorGroupRepository extends JpaRepository<IndicatorGroup, Integer> {
}
