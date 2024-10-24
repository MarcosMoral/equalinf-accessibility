package es.upm.fi.epac.eQualINF.repository;

import es.upm.fi.epac.eQualINF.model.Process;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ProcessRepository extends JpaRepository<Process, Integer> {

    @Query(value = "SELECT * FROM process WHERE coding = :coding", nativeQuery = true)
    Optional<Process> findByCoding(@Param("coding") String coding);

}
