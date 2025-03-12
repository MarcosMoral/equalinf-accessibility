import axios from "axios";

class IndicatorGroupService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllIndicatorGroups(databaseName, token) {
        try {
            const response = await axios.get(`${IndicatorGroupService.BASE_URL}/admin/get-all-indicatorGroups`, 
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

    static async deleteIndicatorGroup(databaseName, indicatorGroupId, token) {
        try {
            const response = await axios.delete(`${IndicatorGroupService.BASE_URL}/admin/delete-indicatorGroup/${indicatorGroupId}`, 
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

    static async getIndicatorGroupById(databaseName, indicatorGroupId, token) {
        try {
            const response = await axios.get(`${IndicatorGroupService.BASE_URL}/admin/get-indicatorGroupById/${indicatorGroupId}`, 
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

    static async updateIndicatorGroup(databaseName, indicatorGroupId, indicatorGroupData, token) {
        try {
            const response = await axios.put(`${IndicatorGroupService.BASE_URL}/admin/update-indicatorGroup/${indicatorGroupId}`, indicatorGroupData,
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

    static async addIndicatorGroup(databaseName, indicatorGroupData, token) {
        try {
            const response = await axios.post(`${IndicatorGroupService.BASE_URL}/admin/addIndicatorGroup`, indicatorGroupData, 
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

export default IndicatorGroupService;