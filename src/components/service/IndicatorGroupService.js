import axios from "axios";

class IndicatorGroupService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllIndicatorGroups(token) {
        try {
            const response = await axios.get(`${IndicatorGroupService.BASE_URL}/admin/get-all-indicatorGroups`, 
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async deleteIndicatorGroup(indicatorGroupId, token) {
        try {
            const response = await axios.delete(`${IndicatorGroupService.BASE_URL}/admin/delete-indicatorGroup/${indicatorGroupId}`, 
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async getIndicatorGroupById(indicatorGroupId, token) {
        try {
            const response = await axios.get(`${IndicatorGroupService.BASE_URL}/admin/get-indicatorGroupById/${indicatorGroupId}`, 
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async updateIndicatorGroup(indicatorGroupId, indicatorGroupData, token) {
        try {
            const response = await axios.put(`${IndicatorGroupService.BASE_URL}/admin/update-indicatorGroup/${indicatorGroupId}`, indicatorGroupData,
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async addIndicatorGroup(indicatorGroupData, token) {
        try {
            const response = await axios.post(`${IndicatorGroupService.BASE_URL}/admin/addIndicatorGroup`, indicatorGroupData, 
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }
}

export default IndicatorGroupService;