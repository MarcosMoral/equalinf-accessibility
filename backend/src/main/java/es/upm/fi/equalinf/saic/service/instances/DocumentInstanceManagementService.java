package es.upm.fi.equalinf.saic.service.instances;

import es.upm.fi.equalinf.saic.BBDD.DatabaseContext;
import es.upm.fi.equalinf.saic.dto.ReqRes;
import es.upm.fi.equalinf.saic.model.Process;
import es.upm.fi.equalinf.saic.model.Attribute;
import es.upm.fi.equalinf.saic.model.Document;
import es.upm.fi.equalinf.saic.model.PossibleValue;
import es.upm.fi.equalinf.saic.model.instances.DocumentInstance;
import es.upm.fi.equalinf.saic.dto.DTOMapper;
import es.upm.fi.equalinf.saic.repository.DocumentRepository;
import es.upm.fi.equalinf.saic.repository.PossibleValueRepository;
import es.upm.fi.equalinf.saic.repository.ProcessRepository;
import es.upm.fi.equalinf.saic.repository.instances.DocumentInstanceRepository;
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
public class DocumentInstanceManagementService {

    @Value("${file.upload-dir}")
    private String storagePath;

    @Autowired
    private DocumentRepository documentRepository;

    @Autowired
    private DocumentInstanceRepository documentInstanceRepository;

    @Autowired
    private PossibleValueRepository possibleValueRepository;

    @Autowired
    private ProcessRepository processRepository;

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Transactional
    public void createAllDocumentInstances() {
        // Obtener todos los documentos de la base de datos
        List<Document> documents = documentRepository.findAll();
        Optional<String> previousDatabaseOpt = getPreviousDatabase();

        for (Document document : documents) {
            // Obtener los atributos del documento
            List<Attribute> attributes = document.getAttributes();

            // Obtener los valores posibles para cada atributo mediante consultas
            Map<Attribute, List<PossibleValue>> attributePossibleValuesMap = attributes.stream()
                    .collect(Collectors.toMap(
                            attribute -> attribute,
                            attribute -> possibleValueRepository.findAllPossibleValuesByAttribute(attribute.getId())));

            // Generar todas las combinaciones de valores posibles
            List<Map<String, String>> combinations = generateCombinations(attributePossibleValuesMap);

            // Crear instancias de documentos basadas en las combinaciones
            for (Map<String, String> combination : combinations) {
                DocumentInstance instance = new DocumentInstance();
                instance.setType("Documento".equals(document.getType()) ? "Fichero" : "Enlace");

                // Reemplazar los valores de los atributos en el código y en el nombre del documento
                String coding = document.getCoding();
                String name = document.getDocument_name();
                for (Map.Entry<String, String> entry : combination.entrySet()) {
                    coding = coding.replace(entry.getKey(), entry.getValue());
                    name = name.replace(entry.getKey(), entry.getValue());
                }
                instance.setCoding(coding);
                instance.setDocument_name(name);

                // Copiar el resto de los campos del documento
                instance.setResponsible_update(document.getResponsible_update());
                Process process = document.getProcess();
                instance.setProcess(process);
                instance.setValid(process.getHidden());
                previousDatabaseOpt.ifPresent(prevDb -> processHistoricalFiles(instance, prevDb));
                documentInstanceRepository.save(instance);

                // Copiar las relaciones de procesos asociados al documento
                List<Process> relatedProcesses = processRepository.findAllProcessByDocumentId(document.getId());
                for (Process relatedProcess : relatedProcesses) {
                    relatedProcess.getLinked_document_instances().add(instance);
                    processRepository.save(relatedProcess);
                }
            }
        }
    }

    @Transactional
    public ReqRes createDocumentInstancesForNewAttributeValues(List<PossibleValue> newValues) {
        ReqRes reqRes = new ReqRes();
        try {
            Integer attributeId = newValues.get(0).getAttribute().getId();

            // Documentos que usan el atributo afectado
            List<Document> documents = documentRepository.findAll();

            for (Document document : documents) {
                boolean hasAttribute = document.getAttributes() != null
                        && document.getAttributes().stream().anyMatch(a -> Objects.equals(a.getId(), attributeId));
                if (!hasAttribute)
                    continue;

                // Para el atributo afectado usar solo los nuevos valores, para el resto todos
                // los actuales
                List<Attribute> attributes = document.getAttributes();
                Map<Attribute, List<PossibleValue>> attributePossibleValuesMap = attributes.stream()
                        .collect(Collectors.toMap(
                                a -> a,
                                a -> Objects.equals(a.getId(), attributeId)
                                        ? newValues
                                        : possibleValueRepository.findAllPossibleValuesByAttribute(a.getId())));

                // Generar combinaciones y crear las nuevas instancias
                List<Map<String, String>> combinations = generateCombinations(attributePossibleValuesMap);
                for (Map<String, String> combination : combinations) {
                    String coding = document.getCoding();
                    String name = document.getDocument_name();
                    for (Map.Entry<String, String> entry : combination.entrySet()) {
                        coding = coding.replace(entry.getKey(), entry.getValue());
                        name = name.replace(entry.getKey(), entry.getValue());
                    }

                    DocumentInstance instance = new DocumentInstance();
                    instance.setType("Documento".equals(document.getType()) ? "Fichero" : "Enlace");
                    instance.setCoding(coding);
                    instance.setDocument_name(name);
                    instance.setResponsible_update(document.getResponsible_update());
                    Process process = document.getProcess();
                    instance.setProcess(process);
                    instance.setValid(process.getHidden());

                    documentInstanceRepository.save(instance);

                    List<Process> relatedProcesses = processRepository.findAllProcessByDocumentId(document.getId());
                    for (Process relatedProcess : relatedProcesses) {
                        relatedProcess.getLinked_document_instances().add(instance);
                        processRepository.save(relatedProcess);
                    }
                }
            }
            reqRes.setStatusCode(200);
            reqRes.setMessage("Document instances created successfully");
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError("Error occurred while creating document instances: " + e.getMessage());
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

    public ReqRes getAllDocumentInstances() {
        ReqRes reqRes = new ReqRes();
        try {
            List<DocumentInstance> result = documentInstanceRepository.findAll();
            if (!result.isEmpty()) {
                reqRes.setDocumentInstances(
                        result.stream().map(DTOMapper::toDocumentInstanceDTO).collect(Collectors.toList()));
                reqRes.setStatusCode(200);
                reqRes.setMessage("Get document instances successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Document instances not found");
            }
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
            return reqRes;
        }
    }

    public ReqRes getInvalidDocumentInstances() {
        ReqRes reqRes = new ReqRes();
        try {
            List<DocumentInstance> result = documentInstanceRepository.findByValidFalse();
            if (!result.isEmpty()) {
                reqRes.setDocumentInstances(
                        result.stream().map(DTOMapper::toDocumentInstanceDTO).collect(Collectors.toList()));
                reqRes.setStatusCode(200);
                reqRes.setMessage("Get document instances successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Document instances not found");
            }
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
            return reqRes;
        }
    }

    public ReqRes getDocumentInstancesByProcess(Integer processId) {
        ReqRes reqRes = new ReqRes();
        try {
            List<DocumentInstance> result = documentInstanceRepository.findByProcessId(processId);
            if (!result.isEmpty()) {
                reqRes.setDocumentInstances(
                        result.stream().map(DTOMapper::toDocumentInstanceDTO).collect(Collectors.toList()));
                reqRes.setStatusCode(200);
                reqRes.setMessage("Get document instances successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Document instances not found");
            }
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
            return reqRes;
        }
    }

    public ReqRes getLinkedDocumentInstancesByProcess(Integer processId) {
        ReqRes reqRes = new ReqRes();
        try {
            List<DocumentInstance> result = documentInstanceRepository
                    .findLinkedDocumentInstancesByProcessId(processId);
            if (!result.isEmpty()) {
                reqRes.setDocumentInstances(
                        result.stream().map(DTOMapper::toDocumentInstanceDTO).collect(Collectors.toList()));
                reqRes.setStatusCode(200);
                reqRes.setMessage("Get document instances successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Document instances not found");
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
            DocumentInstance instance = documentInstanceRepository.findById(instanceId)
                    .orElseThrow(() -> new RuntimeException("Document instance not found"));

            if (instance.getPath() != null && !instance.getPath().isEmpty()) {
                Path oldFilePath = Paths.get(instance.getPath());
                Files.deleteIfExists(oldFilePath);
            }

            Path filePath = storeFile(file);
            instance.setPath(filePath.toString());
            instance.setModified_date(new Date(System.currentTimeMillis()));
            instance.setValid(true);
            documentInstanceRepository.save(instance);
            response.setStatusCode(200);
            response.setMessage("File uploaded successfully");
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("File upload failed: " + e.getMessage());
        }
        return response;
    }

    public ReqRes stillValid(Integer instanceId) {
        ReqRes response = new ReqRes();
        try {
            DocumentInstance instance = documentInstanceRepository.findById(instanceId)
                    .orElseThrow(() -> new RuntimeException("Document instance not found"));
            instance.setModified_date(new Date(System.currentTimeMillis()));
            instance.setValid(true);
            documentInstanceRepository.save(instance);
            response.setStatusCode(200);
            response.setMessage("File validated successfully");
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("File validation failed: " + e.getMessage());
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
                Objects.requireNonNull(file.getOriginalFilename()).replace(" ", "_"));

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
                .resolve(databaseName.replace("equalinf_db", "SAIC").concat("/Documentos_de_referencia"))
                .toAbsolutePath()
                .normalize();
    }

    public ReqRes download(Integer instanceId) {
        ReqRes response = new ReqRes();
        try {
            DocumentInstance instance = documentInstanceRepository.findById(instanceId)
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

    public ReqRes uploadLink(Integer documentInstanceId, ReqRes path) {
        ReqRes reqRes = new ReqRes();
        try {
            Optional<DocumentInstance> documentOptional = documentInstanceRepository.findById(documentInstanceId);
            if (documentOptional.isPresent()) {
                DocumentInstance existingDocument = documentOptional.get();
                existingDocument.setPath(path.getField());
                existingDocument.setModified_date(new Date(System.currentTimeMillis()));
                existingDocument.setValid(true);
                documentInstanceRepository.save(existingDocument);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Path upload successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("DocumentInstance not found for upload");
            }
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
        }
        return reqRes;
    }

    private Path copyHistoricalFile(Path sourceFile, String targetDatabase) throws IOException {
        Path targetDir = resolveStoragePath(targetDatabase);
        Path targetPath = targetDir.resolve(sourceFile.getFileName().toString());
        Files.createDirectories(targetDir);
        return Files.copy(sourceFile, targetPath, StandardCopyOption.REPLACE_EXISTING);
    }

    private void processHistoricalFiles(DocumentInstance newInstance, String previousDatabase) {
        try {
            Optional<String> historicalFile = findHistoricalFile(
                    previousDatabase,
                    newInstance.getCoding(),
                    newInstance.getDocument_name(),
                    newInstance.getType());
            if (historicalFile.isPresent()) {
                if ("Fichero".equals(newInstance.getType())) {
                    Path newFilePath = copyHistoricalFile(
                            Paths.get(historicalFile.get()),
                            DatabaseContext.getCurrentDatabase());
                    newInstance.setPath(newFilePath.toString());
                } else if ("Enlace".equals(newInstance.getType())) {
                    newInstance.setPath(historicalFile.get());
                }
            }
        } catch (Exception e) {
            throw new RuntimeException("Error processing historical files: " + e.getMessage());
        }
    }

    private Optional<String> findHistoricalFile(String previousDb, String coding, String documentName, String type) {
        try {
            String sql;
            List<Object> params = new ArrayList<>();
            sql = "SELECT path FROM " + previousDb + ".document_instance WHERE path IS NOT NULL";
            if ("Enlace".equals(type)) {
                sql += " AND type = ? AND document_name = ?";
                params.add("Enlace");
                params.add(documentName);
            } else {
                sql += " AND coding = ?";
                params.add(coding);
            }
            return Optional.ofNullable(jdbcTemplate.queryForObject(sql, String.class, params.toArray()));
        } catch (EmptyResultDataAccessException e) {
            return Optional.empty();
        }
    }

    private Optional<String> getPreviousDatabase() {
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
            DocumentInstance instance = documentInstanceRepository.findById(instanceId)
                    .orElseThrow(() -> new RuntimeException("Document instance not found"));
            instance.setOmission_reason(reason);
            instance.setValid(true);
            documentInstanceRepository.save(instance);
            response.setStatusCode(200);
            response.setMessage("Reason saved successfully");
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Save reason failed: " + e.getMessage());
        }
        return response;
    }

}