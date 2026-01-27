package es.upm.fi.equalinf.saic.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

import java.util.List;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
@JsonIgnoreProperties(ignoreUnknown = true)
public class DBDTO {
    private int statusCode;
    private String error;
    private String message;

    private String newDatabaseYear;
    private String originalDatabaseYear;
    private String version;

    private List<DataBase> dataBaseList;

}
