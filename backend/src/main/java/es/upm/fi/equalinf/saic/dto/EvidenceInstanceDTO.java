package es.upm.fi.equalinf.saic.dto;

import lombok.Data;
import java.sql.Date;

@Data
public class EvidenceInstanceDTO {
    private Integer id;
    private String coding;
    private String evidence_name;
    private ProcessSummaryDTO process;
    private Date modified_date;
    private String path;
    private Boolean valid;
    private String omission_reason;
}
