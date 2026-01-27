package es.upm.fi.equalinf.saic.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "possible_value")
public class PossibleValue {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String value;
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "attribute_id")
    private Attribute attribute;
}