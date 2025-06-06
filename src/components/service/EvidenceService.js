import axios from "axios";

class EvidenceService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllEvidences(databaseName, token) {
        try {
            const response = await axios.get(`${EvidenceService.BASE_URL}/admin/get-all-evidences`, 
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

    static async deleteEvidence(databaseName, evidenceId, token) {
        try {
            const response = await axios.delete(`${EvidenceService.BASE_URL}/admin/delete-evidence/${evidenceId}`, 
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

    static async getEvidenceById(databaseName, evidenceId, token) {
        try {
            const response = await axios.get(`${EvidenceService.BASE_URL}/admin/get-evidenceById/${evidenceId}`, 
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

    static async updateEvidence(databaseName, evidenceId, evidenceData, token) {
        try {
            const response = await axios.put(`${EvidenceService.BASE_URL}/admin/update-evidence/${evidenceId}`, evidenceData,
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

    static async addEvidence(databaseName, evidenceData, token) {
        try {
            const response = await axios.post(`${EvidenceService.BASE_URL}/admin/addEvidence`, evidenceData, 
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

export default EvidenceService;