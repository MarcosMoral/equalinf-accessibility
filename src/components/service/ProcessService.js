import axios from "axios";

class ProcessService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllProcesses(token) {
        try {
            const response = await axios.get(`${ProcessService.BASE_URL}/admin/get-all-processes`,
                {
                    headers: { Authorization: `Bearer ${token}` }
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async getMyProcesses(token) {
        try {
            const response = await axios.get(`${ProcessService.BASE_URL}/user/get-My-processes`,
                {
                    headers: { Authorization: `Bearer ${token}` }
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async deleteProcess(processId, token) {
        try {
            const response = await axios.delete(`${ProcessService.BASE_URL}/admin/delete-process/${processId}`,
                {
                    headers: { Authorization: `Bearer ${token}` }
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async getProcessById(processId, token) {
        try {
            const response = await axios.get(`${ProcessService.BASE_URL}/admin/get-processById/${processId}`,
                {
                    headers: { Authorization: `Bearer ${token}` }
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async checkCoding(processData, token) {
        try {
            const response = await axios.post(`${ProcessService.BASE_URL}/admin/get-processByCoding`, processData,
                {
                    headers: { Authorization: `Bearer ${token}` }
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async updateProcess(processId, processData, token) {
        try {
            const response = await axios.put(`${ProcessService.BASE_URL}/admin/update-process/${processId}`, processData,
                {
                    headers: { Authorization: `Bearer ${token}` }
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async addProcess(processData, token) {
        try {
            const response = await axios.post(`${ProcessService.BASE_URL}/admin/addProcess`, processData,
                {
                    headers: { Authorization: `Bearer ${token}` }
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }
}

export default ProcessService;