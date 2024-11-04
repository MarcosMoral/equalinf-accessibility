package es.upm.fi.epac.eQualINF.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
@JsonIgnoreProperties(ignoreUnknown = true)
public class AttributeUsageStatus {
    private boolean usedInDocs;
    private boolean usedInEvidence;
    private boolean usedInIndicatorGroups;

    public AttributeUsageStatus(boolean usedInDocs, boolean usedInEvidence, boolean usedInIndicatorGroups) {
        this.usedInDocs = usedInDocs;
        this.usedInEvidence = usedInEvidence;
        this.usedInIndicatorGroups = usedInIndicatorGroups;
    }

}
