import axios from "axios";

class DocumentInstanceService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllDocumentInstances(token) {
        try {
            const response = await axios.get(`${DocumentInstanceService.BASE_URL}/admin/get-all-document-instances`,
                {
                    headers: { Authorization: `Bearer ${token}` }
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async getDocumentInstancesByProcessId(processId, token) {
        try {
            const response = await axios.get(`${DocumentInstanceService.BASE_URL}/user/get-document-instances-by-process/${processId}`,
                {
                    headers: { Authorization: `Bearer ${token}` }
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async uploadDocumentFile(instanceId, token) {
        try {
            const response = await axios.post(`${DocumentInstanceService.BASE_URL}/user/upload-document-file/${instanceId}`,
                {
                    headers: { Authorization: `Bearer ${token}` }
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async downloadDocumentFile(instanceId, token) {
        try {
            const response = await axios.get(`${DocumentInstanceService.BASE_URL}/user/download-document-file/${instanceId}`,
                {
                    headers: { Authorization: `Bearer ${token}` }
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }
}

export default DocumentInstanceService;