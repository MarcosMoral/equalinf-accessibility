import axios from "axios";

class ProcessService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllProcesses(databaseName, token) {
        try {
            const response = await axios.get(`${ProcessService.BASE_URL}/admin/process`,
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
            const response = await axios.get(`${ProcessService.BASE_URL}/user/process`,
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
            const response = await axios.delete(`${ProcessService.BASE_URL}/admin/process/${processId}`,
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
            const response = await axios.get(`${ProcessService.BASE_URL}/admin/process/${processId}`,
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

    static async checkCoding(databaseName, codingToCheck, token) {
        try {
            const response = await axios.get(`${ProcessService.BASE_URL}/admin/process-code`,
                {
                    params: { databaseName: databaseName, coding: codingToCheck },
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
            const response = await axios.put(`${ProcessService.BASE_URL}/admin/process/${processId}`, processData,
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
            const response = await axios.post(`${ProcessService.BASE_URL}/admin/process`, processData,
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
            const response = await axios.put(`${ProcessService.BASE_URL}/admin/process`, processIds,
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