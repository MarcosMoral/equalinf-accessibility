package es.upm.fi.epac.eQualINF.repository;

import es.upm.fi.epac.eQualINF.model.Origin;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface OriginRepository extends JpaRepository<Origin, String> {
}
