package es.upm.fi.epac.eQualINF.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
public class Evidence {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String coding;
    private String attributes;
    private String evidence_name;
    private String description;

    @ManyToOne
    @JoinColumn(name = "process_id")
    private Process process;

}
