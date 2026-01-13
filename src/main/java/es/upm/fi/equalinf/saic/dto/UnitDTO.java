package es.upm.fi.equalinf.saic.dto;

import es.upm.fi.equalinf.saic.model.User;
import lombok.Data;

import java.util.List;

@Data
public class UnitDTO {
    private Integer id;
    private String unit_name;
    private User responsible;
    private List<User> authorizedUsers;
}
