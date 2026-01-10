package es.upm.fi.equalinf.saic.dto;

import es.upm.fi.equalinf.saic.model.*;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;
import org.springframework.core.io.Resource;

import java.sql.Date;
import java.util.List;
import java.util.Map;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
@JsonIgnoreProperties(ignoreUnknown = true)
public class ReqRes {

    private int statusCode;
    private String error;
    private String message;
    private String token;
    private String refreshToken;
    private String expirationTime;

    private String username;
    private String email;
    private String role;
    private String password;
    private User user;
    private List<User> userList;

    private String unit_name;
    private UnitDTO unit;
    private List<UnitDTO> unitList;
    private Map<Integer, List<UnitDTO>> listUserUnits;

    private String type;
    private String coding;
    private String process_name;
    private String version;
    private Date approval_date;
    private ProcessDTO process;
    private List<ProcessDTO> processList;
    private String category;

    private String document_name;
    private String description;
    private DocumentDTO document;
    private List<DocumentDTO> documentList;

    private String evidence_name;
    private EvidenceDTO evidence;
    private List<EvidenceDTO> evidenceList;

    private String indicator_name;
    private String calc_method;
    private String period;
    private String standard;
    private IndicatorDTO indicator;
    private List<IndicatorDTO> indicatorList;
    private Boolean optional;

    private String origin_name;
    private Origin origin;
    private List<Origin> originList;

    private List<DocumentDTO> linked_documents;
    private List<EvidenceDTO> linked_evidences;

    private String indicator_group_name;
    private IndicatorGroupDTO indicatorGroup;
    private List<IndicatorGroupDTO> indicatorGroupList;

    private Integer position;
    private Attribute attribute;
    private List<Attribute> attributeList;

    private String value;
    private PossibleValue possibleValue;
    private List<PossibleValue> possibleValueList;

    private List<DocumentInstanceDTO> documentInstances;
    private List<EvidenceInstanceDTO> evidenceInstances;
    private List<IndicatorInstanceDTO> indicatorInstances;

    private String field;
    private Boolean enable;
    private String omission_reason;

    private transient Resource fileData;
    private UnitDTO responsible_update;
}
