package es.upm.fi.equalinf.saic.dto;

import es.upm.fi.equalinf.saic.model.Attribute;
import lombok.Data;

import java.util.List;

@Data
public class EvidenceDTO {
    private Integer id;
    private String coding;
    private List<Attribute> attributes;
    private String evidence_name;
    private String description;
    private ProcessSummaryDTO process;
}
