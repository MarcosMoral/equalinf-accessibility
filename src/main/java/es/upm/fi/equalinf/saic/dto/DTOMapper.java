package es.upm.fi.equalinf.saic.dto;

import es.upm.fi.equalinf.saic.model.Document;
import es.upm.fi.equalinf.saic.model.Evidence;
import es.upm.fi.equalinf.saic.model.Process;
import es.upm.fi.equalinf.saic.model.*;
import es.upm.fi.equalinf.saic.model.instances.DocumentInstance;
import es.upm.fi.equalinf.saic.model.instances.EvidenceInstance;
import es.upm.fi.equalinf.saic.model.instances.IndicatorInstance;

import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

public class DTOMapper {

    public static ProcessSummaryDTO toProcessSummaryDTO(Process process) {
        if (process == null)
            return null;
        ProcessSummaryDTO dto = new ProcessSummaryDTO();
        dto.setId(process.getId());
        dto.setType(process.getType());
        dto.setCoding(process.getCoding());
        dto.setProcess_name(process.getProcess_name());
        dto.setResponsible_unit(process.getResponsible_unit());
        dto.setVersion(process.getVersion());
        dto.setApproval_date(process.getApproval_date());
        dto.setIs_subprocess(process.getIs_subprocess());
        dto.setHidden(process.getHidden());
        if (process.getProcess_father() != null) {
            dto.setProcess_father_id(process.getProcess_father().getId());
        }
        return dto;
    }

    public static UnitDTO toUnitDTO(Unit unit) {
        if (unit == null)
            return null;
        UnitDTO dto = new UnitDTO();
        dto.setId(unit.getId());
        dto.setUnit_name(unit.getUnit_name());
        dto.setResponsible(unit.getResponsible());
        dto.setAuthorizedUsers(unit.getAuthorizedUsers());
        return dto;
    }

    public static DocumentDTO toDocumentDTO(Document document) {
        if (document == null)
            return null;
        DocumentDTO dto = new DocumentDTO();
        dto.setId(document.getId());
        dto.setType(document.getType());
        dto.setCoding(document.getCoding());
        dto.setAttributes(document.getAttributes());
        dto.setDocument_name(document.getDocument_name());
        dto.setDescription(document.getDescription());
        dto.setResponsible_update(document.getResponsible_update());
        dto.setProcess(toProcessSummaryDTO(document.getProcess()));
        return dto;
    }

    public static EvidenceDTO toEvidenceDTO(Evidence evidence) {
        if (evidence == null)
            return null;
        EvidenceDTO dto = new EvidenceDTO();
        dto.setId(evidence.getId());
        dto.setCoding(evidence.getCoding());
        dto.setAttributes(evidence.getAttributes());
        dto.setEvidence_name(evidence.getEvidence_name());
        dto.setDescription(evidence.getDescription());
        dto.setProcess(toProcessSummaryDTO(evidence.getProcess()));
        return dto;
    }

    public static DocumentInstanceDTO toDocumentInstanceDTO(DocumentInstance instance) {
        if (instance == null)
            return null;
        DocumentInstanceDTO dto = new DocumentInstanceDTO();
        dto.setId(instance.getId());
        dto.setType(instance.getType());
        dto.setCoding(instance.getCoding());
        dto.setDocument_name(instance.getDocument_name());
        dto.setResponsible_update(instance.getResponsible_update());
        dto.setProcess(toProcessSummaryDTO(instance.getProcess()));
        dto.setModified_date(instance.getModified_date());
        dto.setPath(instance.getPath());
        dto.setValid(instance.getValid());
        dto.setOmission_reason(instance.getOmission_reason());
        return dto;
    }

    public static EvidenceInstanceDTO toEvidenceInstanceDTO(EvidenceInstance instance) {
        if (instance == null)
            return null;
        EvidenceInstanceDTO dto = new EvidenceInstanceDTO();
        dto.setId(instance.getId());
        dto.setCoding(instance.getCoding());
        dto.setEvidence_name(instance.getEvidence_name());
        dto.setProcess(toProcessSummaryDTO(instance.getProcess()));
        dto.setModified_date(instance.getModified_date());
        dto.setPath(instance.getPath());
        dto.setValid(instance.getValid());
        dto.setOmission_reason(instance.getOmission_reason());
        return dto;
    }

    public static IndicatorGroupDTO toIndicatorGroupDTO(IndicatorGroup group) {
        if (group == null)
            return null;
        IndicatorGroupDTO dto = new IndicatorGroupDTO();
        dto.setId(group.getId());
        dto.setCoding(group.getCoding());
        dto.setIndicator_group_name(group.getIndicator_group_name());
        dto.setProcess(toProcessSummaryDTO(group.getProcess()));
        dto.setOrigin(group.getOrigin());
        dto.setAttributes(group.getAttributes());
        return dto;
    }

    public static IndicatorDTO toIndicatorDTO(Indicator indicator) {
        if (indicator == null)
            return null;
        IndicatorDTO dto = new IndicatorDTO();
        dto.setId(indicator.getId());
        dto.setCoding(indicator.getCoding());
        dto.setIndicator_name(indicator.getIndicator_name());
        dto.setDescription(indicator.getDescription());
        dto.setCalc_method(indicator.getCalc_method());
        dto.setPeriod(indicator.getPeriod());
        dto.setType(indicator.getType());
        dto.setStandard(indicator.getStandard());
        dto.setIndicatorGroup(toIndicatorGroupDTO(indicator.getIndicatorGroup()));
        dto.setOptional(indicator.getOptional());
        return dto;
    }

    public static ProcessDTO toProcessDTO(Process process) {
        if (process == null)
            return null;
        ProcessDTO dto = new ProcessDTO();
        dto.setId(process.getId());
        dto.setType(process.getType());
        dto.setCoding(process.getCoding());
        dto.setProcess_name(process.getProcess_name());
        dto.setResponsible_unit(toUnitDTO(process.getResponsible_unit()));
        dto.setVersion(process.getVersion());
        dto.setApproval_date(process.getApproval_date());

        // Map father as summary to avoid recursion
        dto.setProcess_father(toProcessSummaryDTO(process.getProcess_father()));

        dto.setIs_subprocess(process.getIs_subprocess());
        dto.setHidden(process.getHidden());

        if (process.getLinked_documents() != null) {
            dto.setLinked_documents(process.getLinked_documents().stream()
                    .map(DTOMapper::toDocumentDTO)
                    .collect(Collectors.toList()));
        } else {
            dto.setLinked_documents(Collections.emptyList());
        }

        if (process.getLinked_evidences() != null) {
            dto.setLinked_evidences(process.getLinked_evidences().stream()
                    .map(DTOMapper::toEvidenceDTO)
                    .collect(Collectors.toList()));
        } else {
            dto.setLinked_evidences(Collections.emptyList());
        }

        if (process.getLinked_document_instances() != null) {
            dto.setLinked_document_instances(process.getLinked_document_instances().stream()
                    .map(DTOMapper::toDocumentInstanceDTO)
                    .collect(Collectors.toList()));
        } else {
            dto.setLinked_document_instances(Collections.emptyList());
        }

        if (process.getLinked_evidence_instances() != null) {
            dto.setLinked_evidence_instances(process.getLinked_evidence_instances().stream()
                    .map(DTOMapper::toEvidenceInstanceDTO)
                    .collect(Collectors.toList()));
        } else {
            dto.setLinked_evidence_instances(Collections.emptyList());
        }

        return dto;
    }

    public static IndicatorInstanceDTO toIndicatorInstanceDTO(IndicatorInstance instance) {
        if (instance == null)
            return null;
        IndicatorInstanceDTO dto = new IndicatorInstanceDTO();
        dto.setId(instance.getId());
        dto.setCoding(instance.getCoding());
        dto.setIndicator_name(instance.getIndicator_name());
        dto.setCalc_method(instance.getCalc_method());
        dto.setPeriod(instance.getPeriod());
        dto.setType(instance.getType());
        dto.setStandard(instance.getStandard());
        dto.setIndicatorGroup(toIndicatorGroupDTO(instance.getIndicatorGroup()));
        dto.setModified_date(instance.getModified_date());
        dto.setField(instance.getField());
        dto.setValid(instance.getValid());
        dto.setOptional(instance.getOptional());
        dto.setEnable(instance.getEnable());
        dto.setOmission_reason(instance.getOmission_reason());
        return dto;
    }
}
