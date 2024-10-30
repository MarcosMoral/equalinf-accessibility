package es.upm.fi.epac.eQualINF.model;

import jakarta.persistence.*;
import lombok.Data;

import java.util.List;

@Data
@Entity
public class Document {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String type;
    private String coding;

    @ManyToMany
    @JoinTable(
            name = "docs_have_attribs",
            joinColumns = @JoinColumn(name = "document_id"),
            inverseJoinColumns = @JoinColumn(name = "attribute_id")
    )
    private List<Attribute> attributes;

    private String document_name;
    private String description;
    @ManyToOne
    @JoinColumn(name = "responsible_update_id")
    private Unit responsible_update;

    @ManyToOne
    @JoinColumn(name = "process_id")
    private Process process;
}
