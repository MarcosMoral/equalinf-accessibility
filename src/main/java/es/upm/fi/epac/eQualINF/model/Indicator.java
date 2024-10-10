package es.upm.fi.epac.eQualINF.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
public class Indicator {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String type;
    private String coding;
    private String indicator_name;
    private String description;

    @ManyToOne
    @JoinColumn(name = "origin")
    private Origin origin;

    @ManyToOne
    @JoinColumn(name = "process_id")
    private Process process;

}