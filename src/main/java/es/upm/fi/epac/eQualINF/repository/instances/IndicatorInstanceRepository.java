package es.upm.fi.epac.eQualINF.repository.instances;

import es.upm.fi.epac.eQualINF.model.instances.IndicatorInstance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface IndicatorInstanceRepository extends JpaRepository<IndicatorInstance, Integer> {
}