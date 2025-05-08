package es.upm.fi.epac.eQualINF.model;

import es.upm.fi.epac.eQualINF.model.instances.DocumentInstance;
import es.upm.fi.epac.eQualINF.model.instances.EvidenceInstance;
import jakarta.persistence.*;
import lombok.Data;

import java.sql.Date;
import java.util.List;

@Data
@Entity
@Table(name = "process")
public class Process {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String type;
    private String coding;
    private String process_name;
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "responsible_unit_id")
    private Unit responsible_unit;
    private String version;
    private Date approval_date;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "process_father_id")
    private Process process_father;
    private Boolean is_subprocess;

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
            name = "linked_document",
            joinColumns = @JoinColumn(name = "process_id"),
            inverseJoinColumns = @JoinColumn(name = "document_id")
    )
    private List<Document> linked_documents;

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
            name = "linked_evidence",
            joinColumns = @JoinColumn(name = "process_id"),
            inverseJoinColumns = @JoinColumn(name = "evidence_id")
    )
    private List<Evidence> linked_evidences;

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
            name = "linked_document_instance",
            joinColumns = @JoinColumn(name = "process_id"),
            inverseJoinColumns = @JoinColumn(name = "document_instance_id")
    )
    private List<DocumentInstance> linked_document_instances;

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
            name = "linked_evidence_instance",
            joinColumns = @JoinColumn(name = "process_id"),
            inverseJoinColumns = @JoinColumn(name = "evidence_instance_id")
    )
    private List<EvidenceInstance> linked_evidence_instances;

    private Boolean hidden;
}