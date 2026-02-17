package es.upm.fi.equalinf.saic.dto;

import es.upm.fi.equalinf.saic.model.Unit;
import lombok.Data;
import java.sql.Date;

@Data
public class DocumentInstanceDTO {
    private Integer id;
    private String type;
    private String coding;
    private String document_name;
    private Unit responsible_update;
    private ProcessSummaryDTO process;
    private Date modified_date;
    private String path;
    private Boolean valid;
    private String omission_reason;
}
