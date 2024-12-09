package es.upm.fi.epac.eQualINF.repository;

import es.upm.fi.epac.eQualINF.model.IndicatorGroup;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface IndicatorGroupRepository extends JpaRepository<IndicatorGroup, Integer> {
    List<IndicatorGroup> findByProcessId(Integer processId);
}
