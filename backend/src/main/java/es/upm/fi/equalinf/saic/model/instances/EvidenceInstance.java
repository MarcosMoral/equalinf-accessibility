package es.upm.fi.equalinf.saic.model.instances;

import es.upm.fi.equalinf.saic.model.Process;
import jakarta.persistence.*;
import lombok.Data;

import java.sql.Date;

@Data
@Entity
@Table(name = "evidence_instance")
public class EvidenceInstance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String coding;
    private String evidence_name;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "process_id")
    private Process process;

    private Date modified_date;
    private String path;
    private Boolean valid;
    private String omission_reason;
}