package es.upm.fi.epac.eQualINF.model;

import jakarta.persistence.*;
import lombok.Data;

import java.sql.Date;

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
    private Integer version;
    private Date approval_date;

}
