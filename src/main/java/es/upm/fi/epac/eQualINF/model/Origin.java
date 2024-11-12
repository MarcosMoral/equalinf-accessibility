package es.upm.fi.epac.eQualINF.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "origin")
public class Origin {
    @Id
    private String origin_name;
}
