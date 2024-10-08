package es.upm.fi.epac.eQualINF.service;

import es.upm.fi.epac.eQualINF.model.Document;
import es.upm.fi.epac.eQualINF.repository.DocumentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import es.upm.fi.epac.eQualINF.dto.ReqRes;

import java.util.List;
import java.util.Optional;

@Service
public class DocumentManagementService {

    @Autowired
    private DocumentRepository documentRepository;

    public ReqRes getAllDocuments() {
        ReqRes reqRes = new ReqRes();
        try {
            List<Document> result = documentRepository.findAll();
            if (!result.isEmpty()) {
                reqRes.setDocumentList(result);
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
                reqRes.setDocument(document);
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
            document.setAttributes(registrationRequest.getAttributes());
            document.setDocument_name(registrationRequest.getDocument_name());
            document.setDescription(registrationRequest.getDescription());
            document.setResponsible_update(registrationRequest.getUser());

            Document documentResult = documentRepository.save(document);
            if (documentResult.getId() > 0) {
                response.setDocument(documentResult);
                response.setMessage("Document registered successfully");
                response.setStatusCode(200);
            }

        } catch (DataIntegrityViolationException e) {
            // Captura errores de clave duplicada u otras violaciones de restricción de integridad
            response.setStatusCode(409); // Conflicto de duplicación
            response.setError("La codificación '" + registrationRequest.getCoding() + "' ya existe.");
        } catch (Exception e) {
            // Captura cualquier otra excepción
            response.setStatusCode(500);
            response.setError(e.getMessage());
        }
        return response;
    }

    public ReqRes updateDocument(Integer documentId, Document updatedDocument) {
        ReqRes reqRes = new ReqRes();
        try {
            Optional<Document> documentOptional = documentRepository.findById(documentId);
            if (documentOptional.isPresent()) {
                Document existingDocument = documentOptional.get();

                existingDocument.setAttributes(updatedDocument.getAttributes());
                existingDocument.setCoding(updatedDocument.getCoding());
                existingDocument.setDescription(updatedDocument.getDescription());
                existingDocument.setDocument_name(updatedDocument.getDocument_name());
                existingDocument.setResponsible_update(updatedDocument.getResponsible_update());
                existingDocument.setType(updatedDocument.getType());

                Document savedDocument = documentRepository.save(existingDocument);
                reqRes.setDocument(savedDocument);
                reqRes.setStatusCode(200);
                reqRes.setMessage("Document updated successfully");
            } else {
                reqRes.setStatusCode(404);
                reqRes.setError("Document not found for update");
            }
        } catch (DataIntegrityViolationException e) {
            // Captura errores de clave duplicada u otras violaciones de restricción de integridad
            reqRes.setStatusCode(409); // Conflicto de duplicación
            reqRes.setError("La codificación '" + updatedDocument.getCoding() + "' ya existe.");
        } catch (Exception e) {
            // Captura cualquier otra excepción
            reqRes.setStatusCode(500);
            reqRes.setError(e.getMessage());
        }
        return reqRes;
    }
}
