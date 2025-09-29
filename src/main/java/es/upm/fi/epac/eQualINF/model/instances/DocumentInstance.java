package es.upm.fi.epac.eQualINF.model.instances;

import es.upm.fi.epac.eQualINF.model.Process;
import es.upm.fi.epac.eQualINF.model.Unit;
import jakarta.persistence.*;
import lombok.Data;

import java.sql.Date;

@Data
@Entity
@Table(name = "document_instance")
public class DocumentInstance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String type;
    private String coding;
    private String document_name;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "responsible_update_id")
    private Unit responsible_update;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "process_id")
    private Process process;

    private Date modified_date;
    private String path;
    private Boolean valid;
    private String omission_reason;
}