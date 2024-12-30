import axios from "axios";

class EvidenceService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllEvidences(token) {
        try {
            const response = await axios.get(`${EvidenceService.BASE_URL}/admin/get-all-evidences`, 
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async deleteEvidence(evidenceId, token) {
        try {
            const response = await axios.delete(`${EvidenceService.BASE_URL}/admin/delete-evidence/${evidenceId}`, 
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async getEvidenceById(evidenceId, token) {
        try {
            const response = await axios.get(`${EvidenceService.BASE_URL}/admin/get-evidenceById/${evidenceId}`, 
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async updateEvidence(evidenceId, evidenceData, token) {
        try {
            const response = await axios.put(`${EvidenceService.BASE_URL}/admin/update-evidence/${evidenceId}`, evidenceData,
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async addEvidence(evidenceData, token) {
        try {
            const response = await axios.post(`${EvidenceService.BASE_URL}/admin/addEvidence`, evidenceData, 
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }
}

export default EvidenceService;