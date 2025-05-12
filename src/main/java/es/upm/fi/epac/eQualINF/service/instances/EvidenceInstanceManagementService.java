package es.upm.fi.epac.eQualINF.service.instances;

import es.upm.fi.epac.eQualINF.BBDD.DatabaseContext;
import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.Attribute;
import es.upm.fi.epac.eQualINF.model.Evidence;
import es.upm.fi.epac.eQualINF.model.PossibleValue;
import es.upm.fi.epac.eQualINF.model.Process;
import es.upm.fi.epac.eQualINF.model.instances.EvidenceInstance;
import es.upm.fi.epac.eQualINF.repository.EvidenceRepository;
import es.upm.fi.epac.eQualINF.repository.PossibleValueRepository;
import es.upm.fi.epac.eQualINF.repository.ProcessRepository;
import es.upm.fi.epac.eQualINF.repository.instances.EvidenceInstanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.sql.Date;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class EvidenceInstanceManagementService {

    @Value("${file.upload-dir}")
    private String storagePath;

    @Autowired
    private EvidenceRepository evidenceRepository;

    @Autowired
    private EvidenceInstanceRepository evidenceInstanceRepository;

    @Autowired
    private PossibleValueRepository possibleValueRepository;

    @Autowired
    private ProcessRepository processRepository;

    @Transactional
    public void createAllEvidenceInstances() {

        List<Evidence> evidences = evidenceRepository.findAll();

        for (Evidence evidence : evidences) {
            List<Attribute> attributes = evidence.getAttributes();

            Map<Attribute, List<PossibleValue>> attributePossibleValuesMap = attributes.stream()
                    .collect(Collectors.toMap(
                            attribute -> attribute,
                            attribute -> possibleValueRepository.findAllPossibleValuesByAttribute(attribute.getId())
                    ));

            List<Map<String, String>> combinations = generateCombinations(attributePossibleValuesMap);

            for (Map<String, String> combination : combinations) {
                EvidenceInstance instance = new EvidenceInstance();

                String coding = evidence.getCoding();
                String name = evidence.getEvidence_name();
                for (Map.Entry<String, String> entry : combination.entrySet()) {
                    coding = coding.replace(entry.getKey(), entry.getValue());
                    name = name.replace(entry.getKey(), entry.getValue());
                }
                instance.setCoding(coding);
                instance.setEvidence_name(name);
                Process process = evidence.getProcess();
                instance.setProcess(process);
                instance.setValid(process.getHidden());

                evidenceInstanceRepository.save(instance);

                List<Process> relatedProcesses = processRepository.findAllProcessByEvidenceId(evidence.getId());
                for (Process relatedProcess : relatedProcesses) {
                    relatedProcess.getLinked_evidence_instances().add(instance);
                    processRepository.save(relatedProcess);
                }
            }
        }
    }

    private List<Map<String, String>> generateCombinations(Map<Attribute, List<PossibleValue>> attributePossibleValuesMap) {
        List<Map<String, String>> combinations = new ArrayList<>();
        generateCombinationsRecursive(new ArrayList<>(attributePossibleValuesMap.keySet()),
                new ArrayList<>(attributePossibleValuesMap.values()), 0, new HashMap<>(), combinations);
        return combinations;
    }

    private void generateCombinationsRecursive(List<Attribute> attributes, List<List<PossibleValue>> possibleValuesLists,
                                               int depth, Map<String, String> currentCombination,
                                               List<Map<String, String>> combinations) {
        if (depth == attributes.size()) {
            combinations.add(new HashMap<>(currentCombination));
            return;
        }

        Attribute attribute = attributes.get(depth);
        List<PossibleValue> possibleValues = possibleValuesLists.get(depth);

        for (PossibleValue value : possibleValues) {
            currentCombination.put(attribute.getCoding(), value.getValue());
            generateCombinationsRecursive(attributes, possibleValuesLists, depth + 1, currentCombination, combinations);
            currentCombination.remove(attribute.getCoding());
        }
    }

    public ReqRes getAllEvidenceInstances() {
        ReqRes reqRes = new ReqRes();
        try {
            List<EvidenceInstance> result = evidenceInstanceRepository.findAll();
            if (!result.isEmpty()) {
                reqRes.setEvidenceInstances(result);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Get evidence instances successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Evidence instances not found");
            }
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
            return reqRes;
        }
    }

    public ReqRes getEvidenceInstancesByProcess(Integer processId) {
        ReqRes reqRes = new ReqRes();
        try {
            List<EvidenceInstance> result = evidenceInstanceRepository.findByProcessId(processId);
            if (!result.isEmpty()) {
                reqRes.setEvidenceInstances(result);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Get evidence instances successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Evidence instances not found");
            }
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
            return reqRes;
        }
    }

    public ReqRes upload(Integer instanceId, MultipartFile file) {
        ReqRes response = new ReqRes();
        try {
            EvidenceInstance instance = evidenceInstanceRepository.findById(instanceId).orElseThrow(() -> new RuntimeException("Document instance not found"));

            if (instance.getPath() != null && !instance.getPath().isEmpty()) {
                Path oldFilePath = Paths.get(instance.getPath());
                Files.deleteIfExists(oldFilePath);
            }

            Path filePath = storeFile(file);
            instance.setPath(filePath.toString());
            instance.setModified_date(new Date(System.currentTimeMillis()));
            instance.setValid(true);
            evidenceInstanceRepository.save(instance);
            response.setStatusCode(200);
            response.setMessage("File uploaded successfully");
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("File upload failed: " + e.getMessage());
        }
        return response;
    }

    private Path storeFile(MultipartFile file) throws IOException {
        Path uploadDir = resolveStoragePath();
        if (!Files.exists(uploadDir)) {
            Files.createDirectories(uploadDir);
        }

        String fileName = String.format("%d_%s",
                System.currentTimeMillis(),
                file.getOriginalFilename().replace(" ", "_"));

        Path targetPath = uploadDir.resolve(fileName);
        file.transferTo(targetPath);

        return targetPath;
    }

    public Path resolveStoragePath() {
        String dbName = DatabaseContext.getCurrentDatabase();
        if (dbName == null) {
            throw new IllegalStateException("No active database context");
        }

        return Paths.get(storagePath)
                .resolve(dbName.replace("pac_db", "SAIC").concat("/Evidencias"))
                .toAbsolutePath()
                .normalize();
    }

    public ReqRes download(Integer instanceId) {
        ReqRes response = new ReqRes();
        try {
            EvidenceInstance instance = evidenceInstanceRepository.findById(instanceId)
                    .orElseThrow(() -> new RuntimeException("Document not found"));

            Path filePath = Paths.get(instance.getPath());
            Resource resource = new FileSystemResource(filePath);

            if (!resource.exists()) {
                throw new RuntimeException("File not found");
            }

            response.setStatusCode(200);
            response.setMessage("Download successful");
            response.setFileData(resource);
            response.setField(instance.getPath());
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Download failed: " + e.getMessage());
        }
        return response;
    }

}