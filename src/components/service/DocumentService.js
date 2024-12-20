import axios from "axios";

class DocumentService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllDocuments(token) {
        try {
            const response = await axios.get(`${DocumentService.BASE_URL}/user/get-all-documents`, 
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async getAllDocumentInstances(token) {
        try {
            const response = await axios.get(`${DocumentService.BASE_URL}/user/get-all-document-instances`, 
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async deleteDocument(documentId, token) {
        try {
            const response = await axios.delete(`${DocumentService.BASE_URL}/admin/delete-document/${documentId}`, 
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async getDocumentById(documentId, token) {
        try {
            const response = await axios.get(`${DocumentService.BASE_URL}/admin/get-documentById/${documentId}`, 
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async updateDocument(documentId, documentData, token) {
        try {
            const response = await axios.put(`${DocumentService.BASE_URL}/admin/update-document/${documentId}`, documentData,
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async addDocument(documentData, token) {
        try {
            const response = await axios.post(`${DocumentService.BASE_URL}/admin/addDocument`, documentData, 
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }
}

export default DocumentService;