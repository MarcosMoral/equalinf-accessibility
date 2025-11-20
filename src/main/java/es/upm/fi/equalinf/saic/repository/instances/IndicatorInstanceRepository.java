package es.upm.fi.equalinf.saic.repository.instances;

import es.upm.fi.equalinf.saic.model.instances.IndicatorInstance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface IndicatorInstanceRepository extends JpaRepository<IndicatorInstance, Integer> {
    List<IndicatorInstance> findByIndicatorGroupId(Integer processGroupId);
    List<IndicatorInstance> findByValidFalse();
}