package es.upm.fi.epac.eQualINF.repository.instances;

import es.upm.fi.epac.eQualINF.model.instances.EvidenceInstance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EvidenceInstanceRepository extends JpaRepository<EvidenceInstance, Integer> {
    List<EvidenceInstance> findByProcessId(Integer processId);
}