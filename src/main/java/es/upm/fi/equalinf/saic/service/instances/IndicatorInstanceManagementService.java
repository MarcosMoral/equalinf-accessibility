package es.upm.fi.equalinf.saic.service.instances;

import es.upm.fi.equalinf.saic.dto.ReqRes;
import es.upm.fi.equalinf.saic.model.Attribute;
import es.upm.fi.equalinf.saic.model.Indicator;
import es.upm.fi.equalinf.saic.model.IndicatorGroup;
import es.upm.fi.equalinf.saic.model.PossibleValue;
import es.upm.fi.equalinf.saic.model.instances.IndicatorInstance;
import es.upm.fi.equalinf.saic.dto.DTOMapper;
import es.upm.fi.equalinf.saic.repository.AttributeRepository;
import es.upm.fi.equalinf.saic.repository.IndicatorGroupRepository;
import es.upm.fi.equalinf.saic.repository.IndicatorRepository;
import es.upm.fi.equalinf.saic.repository.PossibleValueRepository;
import es.upm.fi.equalinf.saic.repository.instances.IndicatorInstanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.sql.Date;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class IndicatorInstanceManagementService {

    @Autowired
    private IndicatorRepository indicatorRepository;

    @Autowired
    private IndicatorInstanceRepository indicatorInstanceRepository;

    @Autowired
    private PossibleValueRepository possibleValueRepository;

    @Autowired
    private IndicatorGroupRepository indicatorGroupRepository;

    @Autowired
    private AttributeRepository attributeRepository;

    @Transactional
    public void createAllIndicatorInstances() {

        List<Indicator> indicators = indicatorRepository.findAll();

        for (Indicator indicator : indicators) {
            List<Attribute> attributes = indicator.getIndicatorGroup().getAttributes();

            Map<Attribute, List<PossibleValue>> attributePossibleValuesMap = attributes.stream()
                    .collect(Collectors.toMap(
                            attribute -> attribute,
                            attribute -> possibleValueRepository.findAllPossibleValuesByAttribute(attribute.getId())));

            List<Map<String, String>> combinations = generateCombinations(attributePossibleValuesMap);

            for (Map<String, String> combination : combinations) {
                IndicatorInstance instance = new IndicatorInstance();

                String coding = indicator.getCoding();
                String name = indicator.getIndicator_name();
                for (Map.Entry<String, String> entry : combination.entrySet()) {
                    coding = coding.replace(entry.getKey(), entry.getValue());
                    name = name.replace(entry.getKey(), entry.getValue());
                }
                instance.setCoding(coding);
                instance.setIndicator_name(name);

                instance.setCalc_method(indicator.getCalc_method());
                instance.setPeriod(indicator.getPeriod());
                instance.setType(indicator.getType());
                instance.setStandard(indicator.getStandard());
                IndicatorGroup indicatorGroup = indicator.getIndicatorGroup();
                instance.setIndicatorGroup(indicatorGroup);
                instance.setValid(indicatorGroup.getProcess().getHidden());
                instance.setOptional(indicator.getOptional());
                instance.setEnable(true); // Default to true, can be updated later
                indicatorInstanceRepository.save(instance);
            }
        }
    }

    @Transactional
    public ReqRes createIndicatorInstancesForNewAttributeValues(List<PossibleValue> newValues) {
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
            List<Indicator> indicators = indicatorRepository.findAll();

            for (Indicator indicator : indicators) {
                boolean hasAttribute = indicator.getIndicatorGroup().getAttributes() != null
                        && indicator.getIndicatorGroup().getAttributes().stream()
                                .anyMatch(a -> Objects.equals(a.getId(), attributeId));
                if (!hasAttribute)
                    continue;

                // Para el atributo afectado usar solo los nuevos valores, para el resto todos
                // los actuales
                List<Attribute> attributes = indicator.getIndicatorGroup().getAttributes();
                Map<Attribute, List<PossibleValue>> attributePossibleValuesMap = attributes.stream()
                        .collect(Collectors.toMap(
                                a -> a,
                                a -> Objects.equals(a.getId(), attributeId)
                                        ? newValues
                                        : possibleValueRepository.findAllPossibleValuesByAttribute(a.getId())));

                // Generar combinaciones y crear las nuevas instancias
                List<Map<String, String>> combinations = generateCombinations(attributePossibleValuesMap);
                for (Map<String, String> combination : combinations) {
                    String coding = indicator.getCoding();
                    String name = indicator.getIndicator_name();
                    for (Map.Entry<String, String> entry : combination.entrySet()) {
                        coding = coding.replace(entry.getKey(), entry.getValue());
                        name = name.replace(entry.getKey(), entry.getValue());
                    }

                    IndicatorInstance instance = new IndicatorInstance();
                    instance.setCoding(coding);
                    instance.setIndicator_name(name);
                    instance.setCalc_method(indicator.getCalc_method());
                    instance.setPeriod(indicator.getPeriod());
                    instance.setType(indicator.getType());
                    instance.setStandard(indicator.getStandard());
                    IndicatorGroup indicatorGroup = indicator.getIndicatorGroup();
                    instance.setIndicatorGroup(indicatorGroup);
                    instance.setValid(indicatorGroup.getProcess().getHidden());
                    instance.setOptional(indicator.getOptional());
                    instance.setEnable(true);

                    indicatorInstanceRepository.save(instance);
                }
            }
            reqRes.setStatusCode(200);
            reqRes.setMessage("Indicator instances created successfully");
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError("Error occurred while creating indicator instances: " + e.getMessage());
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

    public ReqRes getAllIndicatorInstances() {
        ReqRes reqRes = new ReqRes();
        try {
            List<IndicatorInstance> result = indicatorInstanceRepository.findAll();
            if (!result.isEmpty()) {
                reqRes.setIndicatorInstances(
                        result.stream().map(DTOMapper::toIndicatorInstanceDTO).collect(Collectors.toList()));
                reqRes.setStatusCode(200);
                reqRes.setMessage("Get indicator instances successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Indicator instances not found");
            }
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
            return reqRes;
        }
    }

    public ReqRes getInvalidIndicatorInstances() {
        ReqRes reqRes = new ReqRes();
        try {
            List<IndicatorInstance> result = indicatorInstanceRepository.findByValidFalse();
            if (!result.isEmpty()) {
                reqRes.setIndicatorInstances(
                        result.stream().map(DTOMapper::toIndicatorInstanceDTO).collect(Collectors.toList()));
                reqRes.setStatusCode(200);
                reqRes.setMessage("Get indicator instances successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Indicator instances not found");
            }
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
            return reqRes;
        }
    }

    public ReqRes getIndicatorInstancesByProcess(Integer processId) {
        ReqRes reqRes = new ReqRes();
        try {
            List<IndicatorGroup> indicatorGroups = indicatorGroupRepository.findByProcessId(processId);
            List<IndicatorInstance> result = new ArrayList<>();
            for (IndicatorGroup indicatorGroup : indicatorGroups) {
                List<IndicatorInstance> indicatorInstances = indicatorInstanceRepository
                        .findByIndicatorGroupId(indicatorGroup.getId());
                result.addAll(indicatorInstances);
            }
            if (!result.isEmpty()) {
                reqRes.setIndicatorInstances(
                        result.stream().map(DTOMapper::toIndicatorInstanceDTO).collect(Collectors.toList()));
                reqRes.setStatusCode(200);
                reqRes.setMessage("Get indicator instances successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Indicator instances not found");
            }
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
            return reqRes;
        }
    }

    public ReqRes upload(Integer indicatorInstanceId, ReqRes fieldData) {
        ReqRes reqRes = new ReqRes();
        try {
            Optional<IndicatorInstance> indicatorOptional = indicatorInstanceRepository.findById(indicatorInstanceId);
            if (indicatorOptional.isPresent()) {
                IndicatorInstance existingIndicator = indicatorOptional.get();
                existingIndicator.setField(fieldData.getField());
                existingIndicator.setModified_date(new Date(System.currentTimeMillis()));
                existingIndicator.setValid(true);
                indicatorInstanceRepository.save(existingIndicator);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Field upload successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("IndicatorInstance not found for upload");
            }
        } catch (Exception e) {
            // Captura cualquier otra excepción
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
        }
        return reqRes;
    }

    public ReqRes changeEnable(Integer indicatorInstanceId, ReqRes fieldData) {
        ReqRes reqRes = new ReqRes();
        try {
            Optional<IndicatorInstance> indicatorOptional = indicatorInstanceRepository.findById(indicatorInstanceId);
            if (indicatorOptional.isPresent()) {
                IndicatorInstance existingIndicator = indicatorOptional.get();
                existingIndicator.setEnable(fieldData.getEnable());
                if (!fieldData.getEnable()) {
                    existingIndicator.setValid(true);
                } else if (fieldData.getField() == null || fieldData.getField().isEmpty()) {
                    existingIndicator.setValid(false);
                }
                indicatorInstanceRepository.save(existingIndicator);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Enable status changed successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("IndicatorInstance not found for enable change");
            }
        } catch (Exception e) {
            // Captura cualquier otra excepción
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
        }
        return reqRes;
    }

    public ReqRes set_omission_reason(Integer instanceId, String reason) {
        ReqRes response = new ReqRes();
        try {
            IndicatorInstance instance = indicatorInstanceRepository.findById(instanceId)
                    .orElseThrow(() -> new RuntimeException("Indicator instance not found"));
            instance.setOmission_reason(reason);
            indicatorInstanceRepository.save(instance);
            response.setStatusCode(200);
            response.setMessage("Reason saved successfully");
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Save reason failed: " + e.getMessage());
        }
        return response;
    }
}