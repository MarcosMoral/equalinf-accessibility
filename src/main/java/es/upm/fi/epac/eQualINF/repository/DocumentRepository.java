package es.upm.fi.epac.eQualINF.repository;

import es.upm.fi.epac.eQualINF.model.Document;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DocumentRepository  extends JpaRepository<Document, Integer> {
}
