package es.upm.fi.equalinf.saic.model.instances;

import es.upm.fi.equalinf.saic.model.IndicatorGroup;
import jakarta.persistence.*;
import lombok.Data;

import java.sql.Date;

@Data
@Entity
@Table(name = "indicator_instance")
public class IndicatorInstance {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String coding;
    private String indicator_name;
    private String calc_method;
    private String period;
    private String type;
    private String standard;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "indicator_group_id")
    private IndicatorGroup indicatorGroup;

    private Date modified_date;
    private String field;
    private Boolean valid;
    private Boolean optional;
    private Boolean enable;
    private String omission_reason;
}