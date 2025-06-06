import axios from "axios";

class ProcessService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllProcesses(databaseName, token) {
        try {
            const response = await axios.get(`${ProcessService.BASE_URL}/admin/get-all-processes`,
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

    static async getMyProcesses(databaseName, token) {
        try {
            const response = await axios.get(`${ProcessService.BASE_URL}/user/get-My-processes`,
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

    static async deleteProcess(databaseName, processId, token) {
        try {
            const response = await axios.delete(`${ProcessService.BASE_URL}/admin/delete-process/${processId}`,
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

    static async getProcessById(databaseName, processId, token) {
        try {
            const response = await axios.get(`${ProcessService.BASE_URL}/admin/get-processById/${processId}`,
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

    static async checkCoding(databaseName, processData, token) {
        try {
            const response = await axios.post(`${ProcessService.BASE_URL}/admin/get-processByCoding`, processData,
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

    static async updateProcess(databaseName, processId, processData, token) {
        try {
            const response = await axios.put(`${ProcessService.BASE_URL}/admin/update-process/${processId}`, processData,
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

    static async addProcess(databaseName, processData, token) {
        try {
            const response = await axios.post(`${ProcessService.BASE_URL}/admin/addProcess`, processData,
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

    static async setHidden(databaseName, processIds, token) {
        try {
            const response = await axios.put(`${ProcessService.BASE_URL}/admin/set-hidden`, processIds,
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

export default ProcessService;