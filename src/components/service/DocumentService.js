import axios from "axios";

class DocumentService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllDocuments(databaseName, token) {
        try {
            const response = await axios.get(`${DocumentService.BASE_URL}/admin/get-all-documents`, 
            {
                params: { databaseName: databaseName },
                headers: { Authorization: `Bearer ${token}` },
                withCredentials: true
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async deleteDocument(databaseName, documentId, token) {
        try {
            const response = await axios.delete(`${DocumentService.BASE_URL}/admin/delete-document/${documentId}`, 
            {
                params: { databaseName: databaseName },
                headers: { Authorization: `Bearer ${token}` },
                withCredentials: true
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async getDocumentById(databaseName, documentId, token) {
        try {
            const response = await axios.get(`${DocumentService.BASE_URL}/admin/get-documentById/${documentId}`, 
            {
                params: { databaseName: databaseName },
                headers: { Authorization: `Bearer ${token}` },
                withCredentials: true
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async updateDocument(databaseName, documentId, documentData, token) {
        try {
            const response = await axios.put(`${DocumentService.BASE_URL}/admin/update-document/${documentId}`, documentData,
            {
                params: { databaseName: databaseName },
                headers: { Authorization: `Bearer ${token}` },
                withCredentials: true
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async addDocument(databaseName, documentData, token) {
        try {
            const response = await axios.post(`${DocumentService.BASE_URL}/admin/addDocument`, documentData, 
            {
                params: { databaseName: databaseName },
                headers: { Authorization: `Bearer ${token}` },
                withCredentials: true
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }
}

export default DocumentService;