package es.upm.fi.equalinf.saic.service.instances;

import es.upm.fi.equalinf.saic.BBDD.DatabaseContext;
import es.upm.fi.equalinf.saic.dto.ReqRes;
import es.upm.fi.equalinf.saic.model.Attribute;
import es.upm.fi.equalinf.saic.model.Evidence;
import es.upm.fi.equalinf.saic.model.PossibleValue;
import es.upm.fi.equalinf.saic.model.Process;
import es.upm.fi.equalinf.saic.model.instances.EvidenceInstance;
import es.upm.fi.equalinf.saic.dto.DTOMapper;
import es.upm.fi.equalinf.saic.repository.AttributeRepository;
import es.upm.fi.equalinf.saic.repository.EvidenceRepository;
import es.upm.fi.equalinf.saic.repository.PossibleValueRepository;
import es.upm.fi.equalinf.saic.repository.ProcessRepository;
import es.upm.fi.equalinf.saic.repository.instances.EvidenceInstanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.sql.Date;
import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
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

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Autowired
    private AttributeRepository attributeRepository;

    @Transactional
    public void createAllEvidenceInstances() {

        List<Evidence> evidences = evidenceRepository.findAll();
        Optional<String> previousDatabaseOpt = getPreviousDatabase();

        for (Evidence evidence : evidences) {
            List<Attribute> attributes = evidence.getAttributes();

            Map<Attribute, List<PossibleValue>> attributePossibleValuesMap = attributes.stream()
                    .collect(Collectors.toMap(
                            attribute -> attribute,
                            attribute -> possibleValueRepository.findAllPossibleValuesByAttribute(attribute.getId())));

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

                if (process.getHidden()) {
                    previousDatabaseOpt.ifPresent(prevDb -> processHistoricalFiles(instance, prevDb));
                }

                evidenceInstanceRepository.save(instance);

                List<Process> relatedProcesses = processRepository.findAllProcessByEvidenceId(evidence.getId());
                for (Process relatedProcess : relatedProcesses) {
                    relatedProcess.getLinked_evidence_instances().add(instance);
                    processRepository.save(relatedProcess);
                }
            }
        }
    }

    @Transactional
    public ReqRes createEvidenceInstancesForNewAttributeValues(List<PossibleValue> newValues) {
        ReqRes reqRes = new ReqRes();
        try {
            Integer attributeId = newValues.get(0).getAttribute().getId();
            Attribute attribute = attributeRepository.findById(attributeId).orElse(null);
            if (attribute == null) {
                reqRes.setStatusCode(404);
                reqRes.setError("Attribute not found");
                return reqRes;
            }
            // Evidencias que usan el atributo afectado
            List<Evidence> evidences = evidenceRepository.findAll();

            for (Evidence evidence : evidences) {
                boolean hasAttribute = evidence.getAttributes() != null
                        && evidence.getAttributes().stream().anyMatch(a -> Objects.equals(a.getId(), attributeId));
                if (!hasAttribute)
                    continue;

                // Para el atributo afectado usar solo los nuevos valores, para el resto todos
                // los actuales
                List<Attribute> attributes = evidence.getAttributes();
                Map<Attribute, List<PossibleValue>> attributePossibleValuesMap = attributes.stream()
                        .collect(Collectors.toMap(
                                a -> a,
                                a -> Objects.equals(a.getId(), attributeId)
                                        ? newValues
                                        : possibleValueRepository.findAllPossibleValuesByAttribute(a.getId())));

                // Generar combinaciones y crear las nuevas instancias
                List<Map<String, String>> combinations = generateCombinations(attributePossibleValuesMap);
                for (Map<String, String> combination : combinations) {
                    String coding = evidence.getCoding();
                    String name = evidence.getEvidence_name();
                    for (Map.Entry<String, String> entry : combination.entrySet()) {
                        coding = coding.replace(entry.getKey(), entry.getValue());
                        name = name.replace(entry.getKey(), entry.getValue());
                    }

                    EvidenceInstance instance = new EvidenceInstance();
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
            reqRes.setStatusCode(200);
            reqRes.setMessage("Evidence instances created successfully");
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError("Error occurred while creating evidence instances: " + e.getMessage());
            return reqRes;
        }
    }

    private List<Map<String, String>> generateCombinations(
            Map<Attribute, List<PossibleValue>> attributePossibleValuesMap) {
        List<Map<String, String>> combinations = new ArrayList<>();
        generateCombinationsRecursive(new ArrayList<>(attributePossibleValuesMap.keySet()),
                new ArrayList<>(attributePossibleValuesMap.values()), 0, new HashMap<>(), combinations);
        return combinations;
    }

    private void generateCombinationsRecursive(List<Attribute> attributes,
            List<List<PossibleValue>> possibleValuesLists,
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
                reqRes.setEvidenceInstances(
                        result.stream().map(DTOMapper::toEvidenceInstanceDTO).collect(Collectors.toList()));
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

    public ReqRes getInvalidEvidenceInstances() {
        ReqRes reqRes = new ReqRes();
        try {
            List<EvidenceInstance> result = evidenceInstanceRepository.findByValidFalse();
            if (!result.isEmpty()) {
                reqRes.setEvidenceInstances(
                        result.stream().map(DTOMapper::toEvidenceInstanceDTO).collect(Collectors.toList()));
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
                reqRes.setEvidenceInstances(
                        result.stream().map(DTOMapper::toEvidenceInstanceDTO).collect(Collectors.toList()));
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

    public ReqRes getLinkedEvidenceInstancesByProcess(Integer processId) {
        ReqRes reqRes = new ReqRes();
        try {
            List<EvidenceInstance> result = evidenceInstanceRepository
                    .findLinkedEvidenceInstancesByProcessId(processId);
            if (!result.isEmpty()) {
                reqRes.setEvidenceInstances(
                        result.stream().map(DTOMapper::toEvidenceInstanceDTO).collect(Collectors.toList()));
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
            EvidenceInstance instance = evidenceInstanceRepository.findById(instanceId)
                    .orElseThrow(() -> new RuntimeException("Evidence instance not found"));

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

    private Path resolveStoragePath() {
        String dbName = DatabaseContext.getCurrentDatabase();
        if (dbName == null) {
            throw new IllegalStateException("No active database context");
        }

        return resolveStoragePath(dbName);
    }

    private Path resolveStoragePath(String databaseName) {
        return Paths.get(storagePath)
                .resolve(databaseName.replace("equalinf_db", "SAIC").concat("/Evidencias"))
                .toAbsolutePath()
                .normalize();
    }

    public ReqRes download(Integer instanceId) {
        ReqRes response = new ReqRes();
        try {
            EvidenceInstance instance = evidenceInstanceRepository.findById(instanceId)
                    .orElseThrow(() -> new RuntimeException("Evidence not found"));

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

    private Path copyHistoricalFile(Path sourceFile, String targetDatabase) throws IOException {
        Path targetDir = resolveStoragePath(targetDatabase);
        Path targetPath = targetDir.resolve(sourceFile.getFileName().toString());
        Files.createDirectories(targetDir);
        return Files.copy(sourceFile, targetPath, StandardCopyOption.REPLACE_EXISTING);
    }

    private void processHistoricalFiles(EvidenceInstance newInstance, String previousDatabase) {
        try {
            Optional<Path> historicalFile = findHistoricalFile(previousDatabase, newInstance.getCoding());
            if (historicalFile.isPresent()) {
                Path newFilePath = copyHistoricalFile(
                        historicalFile.get(),
                        DatabaseContext.getCurrentDatabase());
                newInstance.setPath(newFilePath.toString());
            }
        } catch (Exception e) {
            throw new RuntimeException("Error processing historical files: " + e.getMessage());
        }
    }

    private Optional<Path> findHistoricalFile(String previousDb, String coding) {
        try {
            String sql = "SELECT path FROM " + previousDb + ".evidence_instance WHERE coding = ? AND path IS NOT NULL";
            String pathStr = jdbcTemplate.queryForObject(sql, String.class, coding);
            return Optional.of(Paths.get(pathStr));
        } catch (EmptyResultDataAccessException e) {
            return Optional.empty();
        }
    }

    private static Optional<String> getPreviousDatabase() {
        Matcher m = Pattern.compile("equalinf_db_(\\d{4})_(\\d{4})").matcher(DatabaseContext.getCurrentDatabase());
        if (m.find()) {
            int startYear = Integer.parseInt(m.group(1));
            if (startYear <= 2024) {
                return Optional.empty();
            }
            String prevDb = String.format("equalinf_db_%04d_%04d", startYear - 1, startYear);
            return Optional.of(prevDb);
        }
        return Optional.empty();
    }

    public ReqRes set_omission_reason(Integer instanceId, String reason) {
        ReqRes response = new ReqRes();
        try {
            EvidenceInstance instance = evidenceInstanceRepository.findById(instanceId)
                    .orElseThrow(() -> new RuntimeException("Evidence instance not found"));
            instance.setOmission_reason(reason);
            instance.setValid(true);
            evidenceInstanceRepository.save(instance);
            response.setStatusCode(200);
            response.setMessage("Reason saved successfully");
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Save reason failed: " + e.getMessage());
        }
        return response;
    }

}