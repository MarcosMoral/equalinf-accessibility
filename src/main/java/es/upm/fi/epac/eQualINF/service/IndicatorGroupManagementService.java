package es.upm.fi.epac.eQualINF.service;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.IndicatorGroup;
import es.upm.fi.epac.eQualINF.repository.IndicatorGroupRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class IndicatorGroupManagementService {

    @Autowired
    private IndicatorGroupRepository indicatorGroupRepository;

    public ReqRes getAllIndicatorGroups() {
        ReqRes reqRes = new ReqRes();
        try {
            List<IndicatorGroup> result = indicatorGroupRepository.findAll();
            if (!result.isEmpty()) {
                reqRes.setIndicatorGroupList(result);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Get indicator groups successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Indicator groups not found");
            }
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
            return reqRes;
        }
    }

    public ReqRes deleteIndicatorGroup(Integer indicatorGroupId) {
        ReqRes reqRes = new ReqRes();
        try {
            Optional<IndicatorGroup> indicatorGroupOptional = indicatorGroupRepository.findById(indicatorGroupId);
            if (indicatorGroupOptional.isPresent()) {
                indicatorGroupRepository.deleteById(indicatorGroupId);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Indicator group deleted successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Indicator group not found for deletion");
            }
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError("Error occurred while deleting indicator group: " + e.getMessage());
        }
        return reqRes;
    }

    public ReqRes getIndicatorGroupById(Integer id) {
        ReqRes reqRes = new ReqRes();
        try {
            IndicatorGroup indicatorGroupById = indicatorGroupRepository.findById(id).orElseThrow(() -> new RuntimeException("Indicator group Not found"));
            reqRes.setIndicatorGroup(indicatorGroupById);
            reqRes.setStatusCode(200);
            reqRes.setMessage("Indicator group with id '" + id + "' found successfully");
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError("Error occurred: " + e.getMessage());
        }
        return reqRes;
    }


    public ReqRes updateIndicatorGroup(Integer indicatorGroupId, IndicatorGroup updatedIndicatorGroup) {
        ReqRes reqRes = new ReqRes();
        try {
            Optional<IndicatorGroup> indicatorGroupOptional = indicatorGroupRepository.findById(indicatorGroupId);
            if (indicatorGroupOptional.isPresent()) {
                IndicatorGroup existingIndicatorGroup = indicatorGroupOptional.get();

                /**
                 * TO DO
                 */

                IndicatorGroup savedIndicatorGroup = indicatorGroupRepository.save(existingIndicatorGroup);
                reqRes.setIndicatorGroup(savedIndicatorGroup);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Indicator group updated successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Indicator group not found for update");
            }
        } catch (DataIntegrityViolationException e) {
            // Captura errores de clave duplicada u otras violaciones de restricción de integridad
            reqRes.setStatusCode(409); // Conflicto de duplicación
            reqRes.setError("La codificación '" + updatedIndicatorGroup.getCoding() + "' ya existe.");
        } catch (Exception e) {
            // Captura cualquier otra excepción
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
        }
        return reqRes;
    }

    public ReqRes addIndicatorGroup(ReqRes registrationRequest) {
        ReqRes response = new ReqRes();
        try {
            IndicatorGroup indicatorGroup = new IndicatorGroup();

            indicatorGroup.setCoding(registrationRequest.getCoding());
            indicatorGroup.setIndicator_group_name(registrationRequest.getIndicator_group_name());
            indicatorGroup.setProcess(registrationRequest.getProcess());
            indicatorGroup.setOrigin(registrationRequest.getOrigin());

            IndicatorGroup indicatorGroupResult = indicatorGroupRepository.save(indicatorGroup);
            if (indicatorGroupResult.getId() > 0) {
                response.setIndicatorGroup(indicatorGroupResult);
                response.setMessage("Indicator group registered successfully");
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
}
