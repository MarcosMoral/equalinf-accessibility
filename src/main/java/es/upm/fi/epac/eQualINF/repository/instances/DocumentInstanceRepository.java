package es.upm.fi.epac.eQualINF.repository.instances;

import es.upm.fi.epac.eQualINF.model.instances.DocumentInstance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DocumentInstanceRepository extends JpaRepository<DocumentInstance, Integer> {
    List<DocumentInstance> findByProcessId(Integer processId);
}