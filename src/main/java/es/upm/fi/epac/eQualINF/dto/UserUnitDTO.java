package es.upm.fi.epac.eQualINF.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import es.upm.fi.epac.eQualINF.model.Unit;
import lombok.Data;

import java.util.List;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
@JsonIgnoreProperties(ignoreUnknown = true)
public class UserUnitDTO {

    private Integer userId;
    private String username;
    private List<Unit> units;

    public UserUnitDTO(Integer userId, String username, List<Unit> units) {
        this.userId = userId;
        this.username = username;
        this.units = units;
    }
}
