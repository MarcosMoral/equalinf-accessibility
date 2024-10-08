package es.upm.fi.epac.eQualINF.repository;

import es.upm.fi.epac.eQualINF.model.Evidence;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EvidenceRepository extends JpaRepository<Evidence, Integer> {
}
