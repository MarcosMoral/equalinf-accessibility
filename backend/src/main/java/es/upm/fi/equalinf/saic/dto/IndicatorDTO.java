package es.upm.fi.equalinf.saic.dto;

import lombok.Data;

@Data
public class IndicatorDTO {
    private Integer id;
    private String coding;
    private String indicator_name;
    private String description;
    private String calc_method;
    private String period;
    private String type;
    private String standard;
    private IndicatorGroupDTO indicatorGroup;
    private Boolean optional;
}
