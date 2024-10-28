package es.upm.fi.epac.eQualINF.repository;

import es.upm.fi.epac.eQualINF.model.Process;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ProcessRepository extends JpaRepository<Process, Integer> {

    Optional<Process> findByCoding(String coding);
}
