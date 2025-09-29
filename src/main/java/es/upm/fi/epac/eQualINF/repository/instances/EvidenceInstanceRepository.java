package es.upm.fi.epac.eQualINF.repository.instances;

import es.upm.fi.epac.eQualINF.model.instances.EvidenceInstance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EvidenceInstanceRepository extends JpaRepository<EvidenceInstance, Integer> {
    List<EvidenceInstance> findByProcessId(Integer processId);

    @Query(value = "SELECT ei.* FROM linked_evidence_instance lei JOIN evidence_instance ei ON lei.evidence_instance_id = ei.id WHERE lei.process_id = :processId", nativeQuery = true)
    List<EvidenceInstance> findLinkedEvidenceInstancesByProcessId(@Param("processId") Integer processId);

    List<EvidenceInstance> findByValidFalse();
}