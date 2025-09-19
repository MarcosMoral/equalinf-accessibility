import axios from "axios";

class IndicatorService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllIndicators(databaseName, token) {
        try {
            const response = await axios.get(`${IndicatorService.BASE_URL}/admin/indicator`, 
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

    static async deleteIndicator(databaseName, indicatorId, token) {
        try {
            const response = await axios.delete(`${IndicatorService.BASE_URL}/admin/indicator/${indicatorId}`, 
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

    static async getIndicatorById(databaseName, indicatorId, token) {
        try {
            const response = await axios.get(`${IndicatorService.BASE_URL}/admin/indicator/${indicatorId}`, 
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

    static async updateIndicator(databaseName, indicatorId, indicatorData, token) {
        try {
            const response = await axios.put(`${IndicatorService.BASE_URL}/admin/indicator/${indicatorId}`, indicatorData,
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

    static async addIndicator(databaseName, indicatorData, token) {
        try {
            const response = await axios.post(`${IndicatorService.BASE_URL}/admin/indicator`, indicatorData, 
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

export default IndicatorService;