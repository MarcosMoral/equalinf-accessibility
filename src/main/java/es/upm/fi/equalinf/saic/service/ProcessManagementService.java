package es.upm.fi.equalinf.saic.service;

import es.upm.fi.equalinf.saic.dto.ReqRes;
import es.upm.fi.equalinf.saic.model.*;
import es.upm.fi.equalinf.saic.model.Process;
import es.upm.fi.equalinf.saic.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class ProcessManagementService {

    @Autowired
    private ProcessRepository processRepository;

    @Autowired
    private DocumentRepository documentRepository;

    @Autowired
    private EvidenceRepository evidenceRepository;

    @Autowired
    private IndicatorGroupRepository indicatorGroupRepository;

    @Autowired
    private IndicatorRepository indicatorRepository;

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private UnitRepository unitRepository;

    public ReqRes getAllProcesses() {
        ReqRes reqRes = new ReqRes();
        try {
            List<Process> result = processRepository.findAll();
            if (!result.isEmpty()) {
                reqRes.setProcessList(result);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Get processes successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Processes not found");
            }
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
            return reqRes;
        }
    }

    public ReqRes deleteProcess(Integer processId) {
        ReqRes reqRes = new ReqRes();
        try {
            Optional<Process> processOptional = processRepository.findById(processId);
            if (processOptional.isPresent()) {
                processRepository.deleteById(processId);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Process deleted successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Process not found for deletion");
            }
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError("Error occurred while deleting process: " + e.getMessage());
        }
        return reqRes;
    }

    public ReqRes getProcessById(Integer id) {
        ReqRes reqRes = new ReqRes();
        try {
            Process processById = processRepository.findById(id).orElseThrow(() -> new RuntimeException("Process Not found"));
            List<Document> documents = documentRepository.findByProcessId(id);
            List<Evidence> evidences = evidenceRepository.findByProcessId(id);
            List<IndicatorGroup> indicatorGroups = indicatorGroupRepository.findByProcessId(id);
            List<Indicator> indicators = indicatorRepository.findAll();
            reqRes.setProcess(processById);
            reqRes.setDocumentList(documents);
            reqRes.setEvidenceList(evidences);
            reqRes.setIndicatorGroupList(indicatorGroups);
            reqRes.setIndicatorList(indicators);
            reqRes.setStatusCode(200);
            reqRes.setMessage("Process with id '" + id + "' found successfully");
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError("Error occurred: " + e.getMessage());
        }
        return reqRes;
    }

    public ReqRes checkCoding(String coding) {
        ReqRes reqRes = new ReqRes();
        try {
            boolean exists = processRepository.findByCoding(coding).isPresent();
            if (exists) {
                reqRes.setStatusCode(200);
                reqRes.setMessage("Process with coding '" + coding + "' already exists");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setMessage("Process with coding '" + coding + "' does not exist");
            }
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError("Error occurred: " + e.getMessage());
        }
        return reqRes;
    }

    public ReqRes updateProcess(Integer processId, ReqRes updatedProcess) {
        ReqRes reqRes = new ReqRes();
        try {
            Optional<Process> processOptional = processRepository.findById(processId);
            if (processOptional.isPresent()) {
                Process existingProcess = processOptional.get();

                existingProcess.setProcess_name(updatedProcess.getProcess_name());
                existingProcess.setResponsible_unit(updatedProcess.getUnit());
                existingProcess.setVersion(updatedProcess.getVersion());
                existingProcess.setApproval_date(updatedProcess.getApproval_date());

                if (updatedProcess.getLinked_documents() != null) {
                    existingProcess.setLinked_documents(updatedProcess.getLinked_documents());
                }
                if (updatedProcess.getLinked_evidences() != null) {
                    existingProcess.setLinked_evidences(updatedProcess.getLinked_evidences());
                }

                Process savedProcess = processRepository.save(existingProcess);
                reqRes.setProcess(savedProcess);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Process updated successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Process not found for update");
            }
        } catch (Exception e) {
            // Captura cualquier otra excepción
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
        }
        return reqRes;
    }

    public ReqRes addProcess(ReqRes registrationRequest) {
        ReqRes response = new ReqRes();
        try {
            Process process = new Process();

            process.setType(registrationRequest.getType());
            process.setCoding(registrationRequest.getCoding());
            process.setProcess_name(registrationRequest.getProcess_name());
            process.setResponsible_unit(registrationRequest.getUnit());
            process.setVersion(registrationRequest.getVersion());
            process.setApproval_date(registrationRequest.getApproval_date());

            if (registrationRequest.getCategory().equals("Subproceso")) {
                process.setIs_subprocess(true);
                Optional<Process> processOptional = processRepository.findById(registrationRequest.getProcess().getId());
                if (processOptional.isPresent()) {
                    process.setProcess_father(processOptional.get());
                } else {
                    response.setStatusCode(404);
                    response.setError("Father process not found");
                    return response;
                }
            } else {
                process.setIs_subprocess(false);
            }

            if (registrationRequest.getLinked_documents() != null) {
                process.setLinked_documents(registrationRequest.getLinked_documents());
            }
            if (registrationRequest.getLinked_evidences() != null) {
                process.setLinked_evidences(registrationRequest.getLinked_evidences());
            }

            process.setHidden(false); // Por defecto, el proceso no está oculto

            Process processResult = processRepository.save(process);
            if (processResult.getId() > 0) {
                response.setProcess(processResult);
                response.setMessage("Process registered successfully");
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

    public ReqRes getMyProcesses(String username) {
        ReqRes reqRes = new ReqRes();
        try {
            Optional<User> userOptional = userRepository.findByUsername(username);
            if (userOptional.isPresent()) {
                List<Unit> units = unitRepository.findAllByUser(userOptional.get().getId());
                List<Process> result = new ArrayList<>();
                for (Unit unit : units) {
                    List<Process> processes = processRepository.findAllProcessByResponsibleUnit(unit.getId());
                    result.addAll(processes);
                }
                if (!result.isEmpty()) {
                    reqRes.setProcessList(result);
                    reqRes.setStatusCode(200);
                    reqRes.setMessage("Get processes successfully");
                } else {
                    reqRes.setStatusCode(404);
                    reqRes.setError("Processes not found");
                }
            }
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
            return reqRes;
        }
    }

    public ReqRes setHidden(List<Integer> processIds) {
        ReqRes reqRes = new ReqRes();
        try {
            for (Integer processId : processIds) {
                Optional<Process> processOptional = processRepository.findById(processId);
                if (processOptional.isPresent()) {
                    Process existingProcess = processOptional.get();
                    existingProcess.setHidden(true);
                    processRepository.save(existingProcess);
                } else {
                    reqRes.setStatusCode(404);
                    reqRes.setError("Process with ID " + processId + " not found");
                    return reqRes;
                }
            }
            reqRes.setStatusCode(200);
            reqRes.setMessage("All processes updated successfully");
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError("Error occurred: " + e.getMessage());
        }
        return reqRes;
    }
}
