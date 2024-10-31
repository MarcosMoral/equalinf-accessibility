package es.upm.fi.epac.eQualINF.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
public class PossibleValue {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String value;
    @ManyToOne
    @JoinColumn(name = "attribute_id")
    private Attribute attribute;
}
