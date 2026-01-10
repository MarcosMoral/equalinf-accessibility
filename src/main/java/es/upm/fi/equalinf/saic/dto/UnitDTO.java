package es.upm.fi.equalinf.saic.dto;

import lombok.Data;

@Data
public class UnitDTO {
    private Integer id;
    private String unit_name;
    // Exclude list of processes to avoid recursion
}
