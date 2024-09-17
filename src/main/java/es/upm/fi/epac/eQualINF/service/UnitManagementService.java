package es.upm.fi.epac.eQualINF.service;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.Unit;
import es.upm.fi.epac.eQualINF.repository.UnitRepository;
import org.springframework.beans.factory.annotation.Autowired;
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

}
