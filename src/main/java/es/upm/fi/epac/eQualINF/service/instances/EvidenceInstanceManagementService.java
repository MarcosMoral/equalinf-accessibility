package es.upm.fi.epac.eQualINF.service.instances;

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
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class EvidenceInstanceManagementService {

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
                for (Map.Entry<String, String> entry : combination.entrySet()) {
                    coding = coding.replace(entry.getKey(), entry.getValue());
                }
                instance.setCoding(coding);

                instance.setEvidence_name(evidence.getEvidence_name());
                instance.setProcess(evidence.getProcess());
                instance.setValid(false);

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
}