package es.upm.fi.equalinf.saic.service;

import es.upm.fi.equalinf.saic.dto.ReqRes;
import es.upm.fi.equalinf.saic.model.Indicator;
import es.upm.fi.equalinf.saic.model.IndicatorGroup;
import es.upm.fi.equalinf.saic.dto.DTOMapper;
import es.upm.fi.equalinf.saic.repository.IndicatorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class IndicatorManagementService {

    @Autowired
    private IndicatorRepository indicatorRepository;

    public ReqRes getAllIndicators() {
        ReqRes reqRes = new ReqRes();
        try {
            List<Indicator> result = indicatorRepository.findAll();
            if (!result.isEmpty()) {
                reqRes.setIndicatorList(result.stream().map(DTOMapper::toIndicatorDTO).collect(Collectors.toList()));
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
            Indicator indicatorById = indicatorRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Indicator Not found"));
            reqRes.setIndicator(DTOMapper.toIndicatorDTO(indicatorById));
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

                existingIndicator.setIndicator_name(updatedIndicator.getIndicator_name());
                existingIndicator.setDescription(updatedIndicator.getDescription());
                existingIndicator.setCalc_method(updatedIndicator.getCalc_method());
                existingIndicator.setPeriod(updatedIndicator.getPeriod());
                existingIndicator.setType(updatedIndicator.getType());
                existingIndicator.setStandard(updatedIndicator.getStandard());
                existingIndicator.setOptional(updatedIndicator.getOptional());

                Indicator savedIndicator = indicatorRepository.save(existingIndicator);
                reqRes.setIndicator(DTOMapper.toIndicatorDTO(savedIndicator));
                reqRes.setStatusCode(200);
                reqRes.setMessage("Indicator updated successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Indicator not found for update");
            }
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
            indicator.setCalc_method(registrationRequest.getCalc_method());
            indicator.setPeriod(registrationRequest.getPeriod());
            indicator.setType(registrationRequest.getType());
            indicator.setStandard(registrationRequest.getStandard());
            indicator.setStandard(registrationRequest.getStandard());
            if (registrationRequest.getIndicatorGroup() != null) {
                IndicatorGroup ig = new IndicatorGroup();
                ig.setId(registrationRequest.getIndicatorGroup().getId());
                indicator.setIndicatorGroup(ig);
            }
            indicator.setOptional(registrationRequest.getOptional());

            Indicator indicatorResult = indicatorRepository.save(indicator);
            if (indicatorResult.getId() > 0) {
                response.setIndicator(DTOMapper.toIndicatorDTO(indicatorResult));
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
