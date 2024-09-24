package es.upm.fi.epac.eQualINF.service;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.Unit;
import es.upm.fi.epac.eQualINF.repository.UnitRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UnitManagementService {
    @Autowired
    private UnitRepository unitRepository;

    public ReqRes getAllUnits() {
        ReqRes reqRes = new ReqRes();
        try {
            List<Unit> result = unitRepository.findAll();
            if (!result.isEmpty()) {
                reqRes.setUnitList(result);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Get units successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setMessage("Units not found");
            }
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setMessage(e.getMessage());
            return reqRes;
        }
    }

    public ReqRes getUnitsByName(String unit_name) {
        ReqRes reqRes = new ReqRes();
        try {
            List<Unit> unitsByName = unitRepository.findByNameFlexible(unit_name);
            if (!unitsByName.isEmpty()) {
                reqRes.setUnitList(unitsByName);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Get units successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setMessage("Units not found");
            }
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setMessage(e.getMessage());
        }
        return reqRes;
    }

    public ReqRes deleteUnit(Integer unitId) {
        ReqRes reqRes = new ReqRes();
        try {
            Optional<Unit> unitOptional = unitRepository.findById(unitId);
            if (unitOptional.isPresent()) {
                unitRepository.deleteById(unitId);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Unit deleted successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setMessage("Unit not found for deletion");
            }
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setMessage("Error occurred while deleting unit: " + e.getMessage());
        }
        return reqRes;
    }

    public ReqRes getUnitById(Integer id) {
        ReqRes reqRes = new ReqRes();
        try {
            Unit unitById = unitRepository.findById(id).orElseThrow(() -> new RuntimeException("Unit Not found"));
            reqRes.setUnit(unitById);
            reqRes.setStatusCode(200);
            reqRes.setMessage("Unit with id '" + id + "' found successfully");
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setMessage("Error occurred: " + e.getMessage());
        }
        return reqRes;
    }


    public ReqRes updateUnit(Integer unitId, Unit updatedUnit) {
        ReqRes reqRes = new ReqRes();
        try {
            Optional<Unit> UnitOptional = unitRepository.findById(unitId);
            if (UnitOptional.isPresent()) {
                Unit existingUnit = UnitOptional.get();
                existingUnit.setUnit_name(updatedUnit.getUnit_name());
                existingUnit.setResponsible(updatedUnit.getResponsible());
                existingUnit.setAuthorizedUsers(updatedUnit.getAuthorizedUsers());

                Unit savedUnit = unitRepository.save(existingUnit);
                reqRes.setUnit(savedUnit);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Unit updated successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setMessage("Unit not found for update");
            }
        } catch (DataIntegrityViolationException e) {
            // Captura errores de clave duplicada u otras violaciones de restricción de integridad
            reqRes.setStatusCode(409); // Conflicto de duplicación
            reqRes.setError("Unit name '" + updatedUnit.getUnit_name() + "' already exists.");
        } catch (Exception e) {
            // Captura cualquier otra excepción
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
        }
        return reqRes;
    }

    public ReqRes addUnit(ReqRes registrationRequest) {
        ReqRes response = new ReqRes();
        try {
            Unit unit = new Unit();
            unit.setUnit_name(registrationRequest.getUnit_name());
            unit.setResponsible(registrationRequest.getUser());
            unit.setAuthorizedUsers(registrationRequest.getUserList());
            Unit unitResult = unitRepository.save(unit);
            if (unitResult.getId() > 0) {
                response.setUnit(unitResult);
                response.setMessage("Unit registered successfully");
                response.setStatusCode(200);
            }

        } catch (DataIntegrityViolationException e) {
            // Captura errores de clave duplicada u otras violaciones de restricción de integridad
            response.setStatusCode(409); // Conflicto de duplicación
            response.setError("Unit name '" + registrationRequest.getUnit_name() + "' already exists.");
        } catch (Exception e) {
            // Captura cualquier otra excepción
            response.setStatusCode(500);
            response.setError(e.getMessage());
        }
        return response;
    }

}
