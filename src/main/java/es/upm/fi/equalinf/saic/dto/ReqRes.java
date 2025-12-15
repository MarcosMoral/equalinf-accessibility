package es.upm.fi.equalinf.saic.dto;

import es.upm.fi.equalinf.saic.model.*;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import es.upm.fi.equalinf.saic.model.Process;
import es.upm.fi.equalinf.saic.model.instances.DocumentInstance;
import es.upm.fi.equalinf.saic.model.instances.EvidenceInstance;
import es.upm.fi.equalinf.saic.model.instances.IndicatorInstance;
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
    private Unit unit;
    private List<Unit> unitList;

    private Map<Integer, List<Unit>> listUserUnits;

    private String type;
    private String coding;
    private String process_name;
    private String version;
    private Date approval_date;
    private Process process;
    private List<Process> processList;
    private String category;

    private String document_name;
    private String description;
    private Document document;
    private List<Document> documentList;

    private String evidence_name;
    private Evidence evidence;
    private List<Evidence> evidenceList;

    private String indicator_name;
    private String calc_method;
    private String period;
    private String standard;
    private Indicator indicator;
    private List<Indicator> indicatorList;
    private Boolean optional;

    private String origin_name;
    private Origin origin;
    private List<Origin> originList;

    private List<Document> linked_documents;
    private List<Evidence> linked_evidences;

    private String indicator_group_name;
    private IndicatorGroup indicatorGroup;
    private List<IndicatorGroup> indicatorGroupList;

    private Integer position;
    private Attribute attribute;
    private List<Attribute> attributeList;

    private String value;
    private PossibleValue possibleValue;
    private List<PossibleValue> possibleValueList;

    private List<DocumentInstance> documentInstances;
    private List<EvidenceInstance> evidenceInstances;
    private List<IndicatorInstance> indicatorInstances;

    private String field;
    private Boolean enable;
    private String omission_reason;

    private transient Resource fileData;
    private Unit responsible_update;
}
