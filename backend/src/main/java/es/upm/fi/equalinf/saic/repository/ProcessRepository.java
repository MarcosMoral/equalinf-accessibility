package es.upm.fi.equalinf.saic.repository;

import es.upm.fi.equalinf.saic.model.Process;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProcessRepository extends JpaRepository<Process, Integer> {

    Optional<Process> findByCoding(String coding);

    @Query(value = "SELECT p.* FROM process p JOIN linked_document ld ON p.id = ld.process_id WHERE ld.document_id = :documentId", nativeQuery = true)
    List<Process> findAllProcessByDocumentId(@Param("documentId") Integer documentId);

    @Query(value = "SELECT p.* FROM process p JOIN linked_evidence le ON p.id = le.process_id WHERE le.evidence_id = :evidenceId", nativeQuery = true)
    List<Process> findAllProcessByEvidenceId(@Param("evidenceId") Integer evidenceId);

    @Query(value = "SELECT p.* FROM process p WHERE p.responsible_unit_id = :unitId", nativeQuery = true)
    List<Process> findAllProcessByResponsibleUnit(@Param("unitId") Integer unitId);

}