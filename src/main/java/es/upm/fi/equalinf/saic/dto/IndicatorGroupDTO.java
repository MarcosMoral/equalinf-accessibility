package es.upm.fi.equalinf.saic.dto;

import es.upm.fi.equalinf.saic.model.Attribute;
import es.upm.fi.equalinf.saic.model.Origin;
import lombok.Data;

import java.util.List;

@Data
public class IndicatorGroupDTO {
    private Integer id;
    private String coding;
    private String indicator_group_name;
    private ProcessSummaryDTO process;
    private Origin origin;
    private List<Attribute> attributes;
}
