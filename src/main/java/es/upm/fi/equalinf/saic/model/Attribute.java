package es.upm.fi.equalinf.saic.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "attribute")
public class Attribute {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String coding;
    private String description;
    private Integer position;
}