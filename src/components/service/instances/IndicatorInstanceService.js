import axios from "axios";

class IndicatorInstanceService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllIndicatorInstances(databaseName, token) {
        try {
            const response = await axios.get(`${IndicatorInstanceService.BASE_URL}/admin/get-all-indicator-instances`, 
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
            const response = await axios.get(`${IndicatorInstanceService.BASE_URL}/user/get-indicator-instances-by-process/${processId}`, 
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
            const response = await axios.put(`${IndicatorInstanceService.BASE_URL}/user/upload-indicator-data/${indicatorInstanceId}`, indData,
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
            const response = await axios.put(`${IndicatorInstanceService.BASE_URL}/user/changeEnable/${indicatorInstanceId}`, indData,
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