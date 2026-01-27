package es.upm.fi.equalinf.saic.service;

import es.upm.fi.equalinf.saic.dto.ReqRes;
import es.upm.fi.equalinf.saic.model.Document;
import es.upm.fi.equalinf.saic.model.Process;
import es.upm.fi.equalinf.saic.model.Unit;
import es.upm.fi.equalinf.saic.dto.DTOMapper;
import es.upm.fi.equalinf.saic.repository.DocumentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class DocumentManagementService {

    @Autowired
    private DocumentRepository documentRepository;

    public ReqRes getAllDocuments() {
        ReqRes reqRes = new ReqRes();
        try {
            List<Document> result = documentRepository.findAll();
            if (!result.isEmpty()) {
                reqRes.setDocumentList(result.stream().map(DTOMapper::toDocumentDTO).collect(Collectors.toList()));
                reqRes.setStatusCode(200);
                reqRes.setMessage("Get documents successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Documents not found");
            }
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
            return reqRes;
        }
    }

    public ReqRes deleteDocument(Integer documentId) {
        ReqRes reqRes = new ReqRes();
        try {
            Optional<Document> documentOptional = documentRepository.findById(documentId);
            if (documentOptional.isPresent()) {
                documentRepository.deleteById(documentId);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Document deleted successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Document not found for deletion");
            }
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError("Error occurred while deleting document: " + e.getMessage());
        }
        return reqRes;
    }

    public ReqRes getDocumentById(Integer id) {
        ReqRes reqRes = new ReqRes();
        try {
            Document document = documentRepository.findById(id).orElse(null);
            if (document != null) {
                reqRes.setDocument(DTOMapper.toDocumentDTO(document));
                reqRes.setStatusCode(200);
                reqRes.setMessage("Get document successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Document not found");
            }
            return reqRes;
        } catch (Exception e) {
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
            return reqRes;
        }
    }

    public ReqRes addDocument(ReqRes registrationRequest) {
        ReqRes response = new ReqRes();
        try {
            Document document = new Document();
            document.setType(registrationRequest.getType());
            document.setCoding(registrationRequest.getCoding());
            document.setAttributes(registrationRequest.getAttributeList());
            document.setDocument_name(registrationRequest.getDocument_name());
            document.setDescription(registrationRequest.getDescription());
            document.setDescription(registrationRequest.getDescription());
            if (registrationRequest.getUnit() != null) {
                Unit u = new Unit();
                u.setId(registrationRequest.getUnit().getId());
                document.setResponsible_update(u);
            }
            if (registrationRequest.getProcess() != null) {
                Process p = new Process();
                p.setId(registrationRequest.getProcess().getId());
                document.setProcess(p);
            }

            Document documentResult = documentRepository.save(document);
            if (documentResult.getId() > 0) {
                response.setDocument(DTOMapper.toDocumentDTO(documentResult));
                response.setMessage("Document registered successfully");
                response.setStatusCode(200);
            }

        } catch (Exception e) {
            String message = e.getMessage();
            if (message != null && message.contains("La codificación ya existe")) {
                // Captura errores de clave duplicada u otras violaciones de restricción de integridad
                response.setStatusCode(409); // Conflicto de duplicación
                response.setError("La codificación '" + registrationRequest.getCoding() + "' ya existe.");
            } else {
                response.setStatusCode(500);
                response.setError(e.getMessage());
            }
        }
        return response;
    }

    public ReqRes updateDocument(Integer documentId, ReqRes updatedDocument) {
        ReqRes reqRes = new ReqRes();
        try {
            Optional<Document> documentOptional = documentRepository.findById(documentId);
            if (documentOptional.isPresent()) {
                Document existingDocument = documentOptional.get();

                existingDocument.setDocument_name(updatedDocument.getDocument_name());
                if (updatedDocument.getResponsible_update() != null) {
                    Unit u = new Unit();
                    u.setId(updatedDocument.getResponsible_update().getId());
                    existingDocument.setResponsible_update(u);
                }
                existingDocument.setDescription(updatedDocument.getDescription());

                Document savedDocument = documentRepository.save(existingDocument);
                reqRes.setDocument(DTOMapper.toDocumentDTO(savedDocument));
                reqRes.setStatusCode(200);
                reqRes.setMessage("Document updated successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Document not found for update");
            }
        } catch (Exception e) {
            // Captura cualquier otra excepción
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
        }
        return reqRes;
    }
}
