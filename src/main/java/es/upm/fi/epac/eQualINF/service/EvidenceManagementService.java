package es.upm.fi.epac.eQualINF.service;


import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.Evidence;
import es.upm.fi.epac.eQualINF.repository.EvidenceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EvidenceManagementService {

    @Autowired
    private EvidenceRepository evidenceRepository;

    public ReqRes getAllEvidences() {
        ReqRes reqRes = new ReqRes();
        try {
            List<Evidence> result = evidenceRepository.findAll();
            if (!result.isEmpty()) {
                reqRes.setEvidenceList(result);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Get evidences successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Evidences not found");
            }
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
            return reqRes;
        }
    }

    public ReqRes deleteEvidence(Integer evidenceId) {
        ReqRes reqRes = new ReqRes();
        try {
            Optional<Evidence> evidenceOptional = evidenceRepository.findById(evidenceId);
            if (evidenceOptional.isPresent()) {
                evidenceRepository.deleteById(evidenceId);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Evidence deleted successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Evidence not found for deletion");
            }
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError("Error occurred while deleting evidence: " + e.getMessage());
        }
        return reqRes;
    }

    public ReqRes getEvidenceById(Integer id) {
        ReqRes reqRes = new ReqRes();
        try {
            Evidence evidenceById = evidenceRepository.findById(id).orElseThrow(() -> new RuntimeException("Evidence Not found"));
            reqRes.setEvidence(evidenceById);
            reqRes.setStatusCode(200);
            reqRes.setMessage("Evidence with id '" + id + "' found successfully");
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError("Error occurred: " + e.getMessage());
        }
        return reqRes;
    }


    public ReqRes updateEvidence(Integer evidenceId, Evidence updatedEvidence) {
        ReqRes reqRes = new ReqRes();
        try {
            Optional<Evidence> evidenceOptional = evidenceRepository.findById(evidenceId);
            if (evidenceOptional.isPresent()) {
                Evidence existingEvidence = evidenceOptional.get();

                existingEvidence.setEvidence_name(updatedEvidence.getEvidence_name());
                existingEvidence.setCoding(updatedEvidence.getCoding());
                existingEvidence.setAttributes(updatedEvidence.getAttributes());
                existingEvidence.setDescription(updatedEvidence.getDescription());
                existingEvidence.setProcess(updatedEvidence.getProcess());

                Evidence savedEvidence = evidenceRepository.save(existingEvidence);
                reqRes.setEvidence(savedEvidence);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Evidence updated successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Evidence not found for update");
            }
        } catch (DataIntegrityViolationException e) {
            // Captura errores de clave duplicada u otras violaciones de restricción de integridad
            reqRes.setStatusCode(409); // Conflicto de duplicación
            reqRes.setError("La codificación '" + updatedEvidence.getCoding() + "' ya existe.");
        } catch (Exception e) {
            // Captura cualquier otra excepción
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
        }
        return reqRes;
    }

    public ReqRes addEvidence(ReqRes registrationRequest) {
        ReqRes response = new ReqRes();
        try {
            Evidence evidence = new Evidence();

            evidence.setCoding(registrationRequest.getCoding());
            evidence.setAttributes(registrationRequest.getAttributes());
            evidence.setEvidence_name(registrationRequest.getEvidence_name());
            evidence.setDescription(registrationRequest.getDescription());
            evidence.setProcess(registrationRequest.getProcess());

            Evidence evidenceResult = evidenceRepository.save(evidence);
            if (evidenceResult.getId() > 0) {
                response.setEvidence(evidenceResult);
                response.setMessage("Evidence registered successfully");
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
