import axios from "axios";

class IndicatorService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllIndicators(token) {
        try {
            const response = await axios.get(`${IndicatorService.BASE_URL}/admin/get-all-indicators`, 
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async deleteIndicator(indicatorId, token) {
        try {
            const response = await axios.delete(`${IndicatorService.BASE_URL}/admin/delete-indicator/${indicatorId}`, 
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async getIndicatorById(indicatorId, token) {
        try {
            const response = await axios.get(`${IndicatorService.BASE_URL}/admin/get-indicatorById/${indicatorId}`, 
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async updateIndicator(indicatorId, indicatorData, token) {
        try {
            const response = await axios.put(`${IndicatorService.BASE_URL}/admin/update-indicator/${indicatorId}`, indicatorData,
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async addIndicator(indicatorData, token) {
        try {
            const response = await axios.post(`${IndicatorService.BASE_URL}/admin/addIndicator`, indicatorData, 
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }
}

export default IndicatorService;