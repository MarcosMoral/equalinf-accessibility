package es.upm.fi.equalinf.saic.repository.instances;

import es.upm.fi.equalinf.saic.model.instances.DocumentInstance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DocumentInstanceRepository extends JpaRepository<DocumentInstance, Integer> {
    List<DocumentInstance> findByProcessId(Integer processId);
    @Query(value = "SELECT di.* FROM linked_document_instance ldi JOIN document_instance di ON ldi.document_instance_id = di.id WHERE ldi.process_id = :processId", nativeQuery = true)
    List<DocumentInstance> findLinkedDocumentInstancesByProcessId(@Param("processId") Integer processId);
    List<DocumentInstance> findByValidFalse();
}