package es.upm.fi.equalinf.saic.dto;

import es.upm.fi.equalinf.saic.model.Attribute;
import es.upm.fi.equalinf.saic.model.Unit;
import lombok.Data;

import java.util.List;

@Data
public class DocumentDTO {
    private Integer id;
    private String type;
    private String coding;
    private List<Attribute> attributes;
    private String document_name;
    private String description;
    private Unit responsible_update;
    private ProcessSummaryDTO process;
}
