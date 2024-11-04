package es.upm.fi.epac.eQualINF.repository;

import es.upm.fi.epac.eQualINF.model.Attribute;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AttributeRepository extends JpaRepository<Attribute, Integer> {

    List<Attribute> findAllByOrderByPositionAsc();

    @Query(value = "SELECT EXISTS (SELECT 1 FROM docs_have_attribs WHERE attribute_id = :attributeId)", nativeQuery = true)
    Long isAttributeUsedInDocs(@Param("attributeId") int attributeId);

    @Query(value = "SELECT EXISTS (SELECT 1 FROM evis_have_attribs WHERE attribute_id = :attributeId)", nativeQuery = true)
    Long isAttributeUsedInEvidence(@Param("attributeId") int attributeId);

    @Query(value = "SELECT EXISTS (SELECT 1 FROM inds_group_have_attribs WHERE attribute_id = :attributeId)", nativeQuery = true)
    Long isAttributeUsedInIndicatorGroups(@Param("attributeId") int attributeId);


}
