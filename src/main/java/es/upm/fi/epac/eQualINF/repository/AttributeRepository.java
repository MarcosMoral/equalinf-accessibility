package es.upm.fi.epac.eQualINF.repository;

import es.upm.fi.epac.eQualINF.model.Attribute;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AttributeRepository extends JpaRepository<Attribute, Integer> {

    List<Attribute> findAllByOrderByPositionAsc();
}
