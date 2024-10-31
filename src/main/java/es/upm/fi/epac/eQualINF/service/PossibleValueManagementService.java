package es.upm.fi.epac.eQualINF.service;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.PossibleValue;
import es.upm.fi.epac.eQualINF.repository.PossibleValueRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PossibleValueManagementService {

    @Autowired
    private PossibleValueRepository possibleValueRepository;

    public ReqRes getAllPossibleValues() {
        ReqRes reqRes = new ReqRes();
        try {
            List<PossibleValue> result = possibleValueRepository.findAll();
            if (!result.isEmpty()) {
                reqRes.setPossibleValueList(result);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Get possible values successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Possible values not found");
            }
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
            return reqRes;
        }
    }

    public ReqRes deletePossibleValue(Integer PossibleValuesId) {
        ReqRes reqRes = new ReqRes();
        try {
            Optional<PossibleValue> PossibleValuesOptional = possibleValueRepository.findById(PossibleValuesId);
            if (PossibleValuesOptional.isPresent()) {
                possibleValueRepository.deleteById(PossibleValuesId);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Possible value deleted successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Possible value not found for deletion");
            }
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError("Error occurred while deleting possible value: " + e.getMessage());
        }
        return reqRes;
    }

    public ReqRes getPossibleValueById(Integer id) {
        ReqRes reqRes = new ReqRes();
        try {
            PossibleValue possibleValue = possibleValueRepository.findById(id).orElse(null);
            if (possibleValue != null) {
                reqRes.setPossibleValue(possibleValue);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Get possible value successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Possible value not found");
            }
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
            return reqRes;
        }
    }

    public ReqRes addPossibleValue(ReqRes registrationRequest) {
        ReqRes response = new ReqRes();
        try {
            PossibleValue possibleValue = new PossibleValue();
            possibleValue.setValue(registrationRequest.getValue());
            possibleValue.setAttribute(registrationRequest.getAttribute());

            PossibleValue possibleValueResult = possibleValueRepository.save(possibleValue);
            if (possibleValueResult.getValue() != null) {
                response.setPossibleValue(possibleValueResult);
                response.setMessage("Possible value registered successfully");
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

    public ReqRes updatePossibleValue(Integer PossibleValuesId, PossibleValue updatedPossibleValue) {
        ReqRes reqRes = new ReqRes();
        try {
            Optional<PossibleValue> PossibleValuesOptional = possibleValueRepository.findById(PossibleValuesId);
            if (PossibleValuesOptional.isPresent()) {
                PossibleValue existingPossibleValues = PossibleValuesOptional.get();

                existingPossibleValues.setValue(updatedPossibleValue.getValue());

                PossibleValue savedPossibleValues = possibleValueRepository.save(existingPossibleValues);
                reqRes.setPossibleValue(savedPossibleValues);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Possible value updated successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Possible value not found for update");
            }
        } catch (Exception e) {
            // Captura cualquier otra excepción
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
        }
        return reqRes;
    }
}
