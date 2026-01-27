package es.upm.fi.equalinf.saic.dto;

import es.upm.fi.equalinf.saic.model.Unit;
import lombok.Data;
import java.sql.Date;

@Data
public class ProcessSummaryDTO {
    private Integer id;
    private String type;
    private String coding;
    private String process_name;
    private Unit responsible_unit;
    private String version;
    private Date approval_date;
    private Boolean is_subprocess;
    private Boolean hidden;
    private Integer process_father_id;
}
