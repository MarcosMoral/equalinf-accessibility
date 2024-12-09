package es.upm.fi.epac.eQualINF.repository;

import es.upm.fi.epac.eQualINF.model.Document;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DocumentRepository  extends JpaRepository<Document, Integer> {
    List<Document> findByProcessId(Integer processId);
}
