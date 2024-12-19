package es.upm.fi.epac.eQualINF.service.instances;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.Process;
import es.upm.fi.epac.eQualINF.model.Attribute;
import es.upm.fi.epac.eQualINF.model.Document;
import es.upm.fi.epac.eQualINF.model.PossibleValue;
import es.upm.fi.epac.eQualINF.model.instances.DocumentInstance;
import es.upm.fi.epac.eQualINF.repository.DocumentRepository;
import es.upm.fi.epac.eQualINF.repository.PossibleValueRepository;
import es.upm.fi.epac.eQualINF.repository.ProcessRepository;
import es.upm.fi.epac.eQualINF.repository.instances.DocumentInstanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class DocumentInstanceManagementService {

    @Autowired
    private DocumentRepository documentRepository;

    @Autowired
    private DocumentInstanceRepository documentInstanceRepository;

    @Autowired
    private PossibleValueRepository possibleValueRepository;

    @Autowired
    private ProcessRepository processRepository;

    @Transactional
    public void createAllDocumentInstances() {
        // Obtener todos los documentos de la base de datos
        List<Document> documents = documentRepository.findAll();

        for (Document document : documents) {
            // Obtener los atributos del documento
            List<Attribute> attributes = document.getAttributes();

            // Obtener los valores posibles para cada atributo mediante consultas
            Map<Attribute, List<PossibleValue>> attributePossibleValuesMap = attributes.stream()
                    .collect(Collectors.toMap(
                            attribute -> attribute,
                            attribute -> possibleValueRepository.findAllPossibleValuesByAttribute(attribute.getId())
                    ));

            // Generar todas las combinaciones de valores posibles
            List<Map<String, String>> combinations = generateCombinations(attributePossibleValuesMap);

            // Crear instancias de documentos basadas en las combinaciones
            for (Map<String, String> combination : combinations) {
                DocumentInstance instance = new DocumentInstance();
                instance.setType("Documento".equals(document.getType()) ? "Fichero" : "Enlace");

                // Reemplazar los valores de los atributos en el código
                String coding = document.getCoding();
                for (Map.Entry<String, String> entry : combination.entrySet()) {
                    coding = coding.replace(entry.getKey(), entry.getValue());
                }
                instance.setCoding(coding);

                // Copiar el resto de los campos del documento
                instance.setDocument_name(document.getDocument_name());
                instance.setResponsible_update(document.getResponsible_update());
                instance.setProcess(document.getProcess());
                instance.setValid(false);

                // Guardar la instancia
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

    public ReqRes getAllDocumentInstances() {
        ReqRes reqRes = new ReqRes();
        try {
            List<DocumentInstance> result = documentInstanceRepository.findAll();
            if (!result.isEmpty()) {
                reqRes.setDocumentInstances(result);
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
                reqRes.setDocumentInstances(result);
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
}