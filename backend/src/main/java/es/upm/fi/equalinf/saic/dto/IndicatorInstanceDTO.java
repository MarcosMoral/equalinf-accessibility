package es.upm.fi.equalinf.saic.dto;

import lombok.Data;
import java.sql.Date;

@Data
public class IndicatorInstanceDTO {
    private Integer id;
    private String coding;
    private String indicator_name;
    private String calc_method;
    private String period;
    private String type;
    private String standard;
    private IndicatorGroupDTO indicatorGroup;
    private Date modified_date;
    private String field;
    private Boolean valid;
    private Boolean optional;
    private Boolean enable;
    private String omission_reason;
}
