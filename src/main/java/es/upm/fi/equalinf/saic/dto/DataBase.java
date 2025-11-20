package es.upm.fi.equalinf.saic.dto;

import lombok.Data;

@Data
public class DataBase {

    private String databaseName;
    private String version;
    private String state;
    private int nStrategicsProcesses;
    private int nKeysProcesses;
    private int nSupportsProcesses;
    private int nDocuments;
    private int nEvidences;
    private int nIndicators;

}
