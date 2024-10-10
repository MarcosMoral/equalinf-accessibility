package es.upm.fi.epac.eQualINF.service;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.Indicator;
import es.upm.fi.epac.eQualINF.repository.IndicatorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class IndicatorManagementService {

    @Autowired
    private IndicatorRepository indicatorRepository;

    public ReqRes getAllIndicators() {
        ReqRes reqRes = new ReqRes();
        try {
            List<Indicator> result = indicatorRepository.findAll();
            if (!result.isEmpty()) {
                reqRes.setIndicatorList(result);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Get indicators successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Indicators not found");
            }
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
            return reqRes;
        }
    }

    public ReqRes deleteIndicator(Integer indicatorId) {
        ReqRes reqRes = new ReqRes();
        try {
            Optional<Indicator> indicatorOptional = indicatorRepository.findById(indicatorId);
            if (indicatorOptional.isPresent()) {
                indicatorRepository.deleteById(indicatorId);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Indicator deleted successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Indicator not found for deletion");
            }
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError("Error occurred while deleting indicator: " + e.getMessage());
        }
        return reqRes;
    }

    public ReqRes getIndicatorById(Integer id) {
        ReqRes reqRes = new ReqRes();
        try {
            Indicator indicatorById = indicatorRepository.findById(id).orElseThrow(() -> new RuntimeException("Indicator Not found"));
            reqRes.setIndicator(indicatorById);
            reqRes.setStatusCode(200);
            reqRes.setMessage("Indicator with id '" + id + "' found successfully");
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError("Error occurred: " + e.getMessage());
        }
        return reqRes;
    }


    public ReqRes updateIndicator(Integer indicatorId, Indicator updatedIndicator) {
        ReqRes reqRes = new ReqRes();
        try {
            Optional<Indicator> indicatorOptional = indicatorRepository.findById(indicatorId);
            if (indicatorOptional.isPresent()) {
                Indicator existingIndicator = indicatorOptional.get();

                existingIndicator.setCoding(updatedIndicator.getCoding());
                existingIndicator.setIndicator_name(updatedIndicator.getIndicator_name());
                existingIndicator.setDescription(updatedIndicator.getDescription());
                existingIndicator.setType(updatedIndicator.getType());
                existingIndicator.setProcess(updatedIndicator.getProcess());
                existingIndicator.setOrigin(updatedIndicator.getOrigin());

                Indicator savedIndicator = indicatorRepository.save(existingIndicator);
                reqRes.setIndicator(savedIndicator);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Indicator updated successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Indicator not found for update");
            }
        } catch (DataIntegrityViolationException e) {
            // Captura errores de clave duplicada u otras violaciones de restricción de integridad
            reqRes.setStatusCode(409); // Conflicto de duplicación
            reqRes.setError("La codificación '" + updatedIndicator.getCoding() + "' ya existe.");
        } catch (Exception e) {
            // Captura cualquier otra excepción
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
        }
        return reqRes;
    }

    public ReqRes addIndicator(ReqRes registrationRequest) {
        ReqRes response = new ReqRes();
        try {
            Indicator indicator = new Indicator();

            indicator.setCoding(registrationRequest.getCoding());
            indicator.setIndicator_name(registrationRequest.getIndicator_name());
            indicator.setDescription(registrationRequest.getDescription());
            indicator.setType(registrationRequest.getType());
            indicator.setOrigin(registrationRequest.getOrigin());
            indicator.setProcess(registrationRequest.getProcess());

            Indicator indicatorResult = indicatorRepository.save(indicator);
            if (indicatorResult.getId() > 0) {
                response.setIndicator(indicatorResult);
                response.setMessage("Indicator registered successfully");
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
