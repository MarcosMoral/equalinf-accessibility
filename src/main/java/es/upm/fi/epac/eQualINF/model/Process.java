package es.upm.fi.epac.eQualINF.model;

import jakarta.persistence.*;
import lombok.Data;

import java.sql.Date;
import java.util.List;

@Data
@Entity
public class Process {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String type;
    private String coding;
    private String process_name;
    @ManyToOne
    @JoinColumn(name = "responsible_unit_id")
    private Unit responsible_unit;
    private String version;
    private Date approval_date;


    @ManyToOne
    @JoinColumn(name = "process_father_id")
    private Process process_father;
    private Boolean is_subprocess;

    @ManyToMany
    @JoinTable(
            name = "process_has_documents",
            joinColumns = @JoinColumn(name = "process_id"),
            inverseJoinColumns = @JoinColumn(name = "document_id")
    )
    private List<Document> documents;
}
