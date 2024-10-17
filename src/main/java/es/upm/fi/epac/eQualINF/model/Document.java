package es.upm.fi.epac.eQualINF.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
public class Document {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String type;
    private String coding;
    private String attributes;
    private String document_name;
    private String description;
    @ManyToOne
    @JoinColumn(name = "responsible_update_id")
    private Unit responsible_update;

    @ManyToOne
    @JoinColumn(name = "process_id")
    private Process process;

}
