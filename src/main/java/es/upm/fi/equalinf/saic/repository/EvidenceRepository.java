package es.upm.fi.equalinf.saic.repository;

import es.upm.fi.equalinf.saic.model.Evidence;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EvidenceRepository extends JpaRepository<Evidence, Integer> {
    List<Evidence> findByProcessId(Integer processId);
}