package es.upm.fi.epac.eQualINF.repository;

import es.upm.fi.epac.eQualINF.model.Evidence;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EvidenceRepository extends JpaRepository<Evidence, Integer> {
    List<Evidence> findByProcessId(Integer processId);
}