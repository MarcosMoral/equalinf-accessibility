package es.upm.fi.equalinf.saic.dto;

import es.upm.fi.equalinf.saic.model.Unit;
import lombok.Data;

import java.sql.Date;
import java.util.List;

@Data
public class ProcessDTO {
    private Integer id;
    private String type;
    private String coding;
    private String process_name;
    private UnitDTO responsible_unit;
    private String version;
    private Date approval_date;
    private ProcessSummaryDTO process_father;
    private Boolean is_subprocess;
    private List<DocumentDTO> linked_documents;
    private List<EvidenceDTO> linked_evidences;
    private List<DocumentInstanceDTO> linked_document_instances;
    private List<EvidenceInstanceDTO> linked_evidence_instances;
    private Boolean hidden;
}
