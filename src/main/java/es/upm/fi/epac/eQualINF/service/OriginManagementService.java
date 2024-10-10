package es.upm.fi.epac.eQualINF.service;

import es.upm.fi.epac.eQualINF.dto.ReqRes;
import es.upm.fi.epac.eQualINF.model.Origin;
import es.upm.fi.epac.eQualINF.repository.OriginRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OriginManagementService {

    @Autowired
    private OriginRepository originRepository;

    public ReqRes getAllOrigins() {
        ReqRes reqRes = new ReqRes();
        try {
            List<Origin> result = originRepository.findAll();
            if (!result.isEmpty()) {
                reqRes.setOriginList(result);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Get origins successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Origins not found");
            }
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
            return reqRes;
        }
    }
}
