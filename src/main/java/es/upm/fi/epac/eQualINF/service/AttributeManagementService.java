package es.upm.fi.epac.eQualINF.service;

import es.upm.fi.epac.eQualINF.dto.AttributeUsageStatus;
import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.Attribute;
import es.upm.fi.epac.eQualINF.repository.AttributeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class AttributeManagementService {

    @Autowired
    private AttributeRepository attributeRepository;

    public ReqRes getAllAttributes() {
        ReqRes reqRes = new ReqRes();
        try {
            List<Attribute> result = attributeRepository.findAllByOrderByPositionAsc();
            if (!result.isEmpty()) {
                reqRes.setAttributeList(result);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Get attributes successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Attributes not found");
            }
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
            return reqRes;
        }
    }

    public ReqRes deleteAttribute(Integer attributeId) {
        ReqRes reqRes = new ReqRes();
        try {
            Optional<Attribute> attributeOptional = attributeRepository.findById(attributeId);
            if (attributeOptional.isPresent()) {
                attributeRepository.deleteById(attributeId);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Attribute deleted successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Attribute not found for deletion");
            }
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError("Error occurred while deleting attribute: " + e.getMessage());
        }
        return reqRes;
    }

    public ReqRes getAttributeById(Integer id) {
        ReqRes reqRes = new ReqRes();
        try {
            Attribute attribute = attributeRepository.findById(id).orElse(null);
            if (attribute != null) {
                reqRes.setAttribute(attribute);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Get attribute successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Attribute not found");
            }
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
            return reqRes;
        }
    }

    public ReqRes addAttribute(ReqRes registrationRequest) {
        ReqRes response = new ReqRes();
        try {
            Attribute attribute = new Attribute();
            attribute.setCoding(registrationRequest.getCoding());
            attribute.setDescription(registrationRequest.getDescription());
            attribute.setPosition(registrationRequest.getPosition());

            Attribute attributeResult = attributeRepository.save(attribute);
            if (attributeResult.getId() > 0) {
                response.setAttribute(attributeResult);
                response.setMessage("Attribute registered successfully");
                response.setStatusCode(200);
            }
        } catch (DataIntegrityViolationException e) {
            // Captura errores de clave duplicada u otras violaciones de restricción de integridad
            response.setStatusCode(409); // Conflicto de duplicación
            response.setError("La codificación '" + registrationRequest.getCoding() + "' ya existe.");
        } catch (Exception e) {
            // Captura cualquier otra excepción
            response.setStatusCode(500);
            response.setError(e.getMessage());
        }
        return response;
    }

    public ReqRes updateAttribute(Integer attributeId, Attribute updatedAttribute) {
        ReqRes reqRes = new ReqRes();
        try {
            Optional<Attribute> attributeOptional = attributeRepository.findById(attributeId);
            if (attributeOptional.isPresent()) {
                Attribute existingAttribute = attributeOptional.get();

                existingAttribute.setDescription(updatedAttribute.getDescription());
                existingAttribute.setPosition(updatedAttribute.getPosition());

                Attribute savedAttribute = attributeRepository.save(existingAttribute);
                reqRes.setAttribute(savedAttribute);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Attribute updated successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Attribute not found for update");
            }
        } catch (Exception e) {
            // Captura cualquier otra excepción
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
        }
        return reqRes;
    }

    public ReqRes updateAttributeList(List<Attribute> attributeList) {
        ReqRes reqRes = new ReqRes();
        List<Attribute> updatedAttributes = new ArrayList<>();
        List<String> errors = new ArrayList<>();

        try {
            for (Attribute updatedAttribute : attributeList) {
                Integer attributeId = updatedAttribute.getId();
                Optional<Attribute> attributeOptional = attributeRepository.findById(attributeId);

                if (attributeOptional.isPresent()) {
                    Attribute existingAttribute = attributeOptional.get();

                    existingAttribute.setDescription(updatedAttribute.getDescription());
                    existingAttribute.setPosition(updatedAttribute.getPosition());

                    updatedAttributes.add(existingAttribute);
                } else {
                    errors.add("Attribute with ID " + attributeId + " not found for update.");
                }
            }

            if (!updatedAttributes.isEmpty()) {
                attributeRepository.saveAll(updatedAttributes);
            }
            if (errors.isEmpty()) {
                reqRes.setStatusCode(200);
                reqRes.setMessage("All attributes updated successfully");
            } else {
                reqRes.setStatusCode(207); // Código para éxito parcial
                reqRes.setMessage("Some attributes were updated successfully, but some updates failed");
                reqRes.setError(String.join("; ", errors));
            }

            reqRes.setAttributeList(updatedAttributes);

        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
        }

        return reqRes;
    }

    public AttributeUsageStatus getAttributeUsageStatus(Integer attributeId) {
        boolean usedInDocs = attributeRepository.isAttributeUsedInDocs(attributeId) > 0;
        boolean usedInEvidence = attributeRepository.isAttributeUsedInEvidence(attributeId) > 0;
        boolean usedInIndicatorGroups = attributeRepository.isAttributeUsedInIndicatorGroups(attributeId) > 0;

        return new AttributeUsageStatus(usedInDocs, usedInEvidence, usedInIndicatorGroups);
    }
}