package es.upm.fi.equalinf.saic.repository;

import es.upm.fi.equalinf.saic.model.Origin;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface OriginRepository extends JpaRepository<Origin, String> {
}
