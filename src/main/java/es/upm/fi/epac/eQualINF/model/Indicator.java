package es.upm.fi.epac.eQualINF.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
public class Indicator {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String coding;
    private String indicator_name;
    private String description;
    private String calc_method;
    private String period;
    private String type;
    private String standard;

   @ManyToOne
   @JoinColumn(name = "indicator_group_id")
   private IndicatorGroup indicatorGroup;

}