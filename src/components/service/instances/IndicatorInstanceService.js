import axios from "axios";

class IndicatorInstanceService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllIndicatorInstances(databaseName, token) {
        try {
            const response = await axios.get(`${IndicatorInstanceService.BASE_URL}/admin/indicator-instance`,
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

    static async getInvalidIndicatorInstances(databaseName, token) {
        try {
            const response = await axios.get(`${IndicatorInstanceService.BASE_URL}/admin/invalid-indicator-instance`,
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

    static async getIndicatorInstancesByProcessId(databaseName, processId, token) {
        try {
            const response = await axios.get(`${IndicatorInstanceService.BASE_URL}/user/indicator-instance/${processId}`,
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

    static async updateIndicator(databaseName, indicatorInstanceId, indData, token) {
        try {
            const response = await axios.put(`${IndicatorInstanceService.BASE_URL}/user/indicator-data/${indicatorInstanceId}`, indData,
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

    static async changeEnable(databaseName, indicatorInstanceId, indData, token) {
        try {
            const response = await axios.put(`${IndicatorInstanceService.BASE_URL}/user/indicator-instance/${indicatorInstanceId}`, indData,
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

    static async set_omission_reason(databaseName, instanceId, reason, token) {
        try {
            const response = await axios.put(`${IndicatorInstanceService.BASE_URL}/admin/indicator-instance/${instanceId}`,
                {
                    params: { databaseName: databaseName, reason: reason },
                    headers: { Authorization: `Bearer ${token}` },
                    withCredentials: true
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

        static async createIndicatorInstancesForNewAttributeValues(databaseName, newValues, token) {
        try {
            const response = await axios.post(`${IndicatorInstanceService.BASE_URL}/admin/indicator-instance`, newValues,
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

export default IndicatorInstanceService;