import axios from "axios";

class AttributeService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllAttributes(databaseName, token) {
        try {
            const response = await axios.get(`${AttributeService.BASE_URL}/user/get-all-attributes`,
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

    static async deleteAttribute(databaseName, attributeId, token) {
        try {
            const response = await axios.delete(`${AttributeService.BASE_URL}/admin/delete-attribute/${attributeId}`,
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

    static async getAttributeById(databaseName, attributeId, token) {
        try {
            const response = await axios.get(`${AttributeService.BASE_URL}/admin/get-attributeById/${attributeId}`,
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

    static async updateAttribute(databaseName, attributeId, attributeData, token) {
        try {
            const response = await axios.put(`${AttributeService.BASE_URL}/admin/update-attribute/${attributeId}`, attributeData,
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

    static async updateAll(databaseName, attributeList, token) {
        try {
            const response = await axios.put(`${AttributeService.BASE_URL}/admin/update-all-attributes`, attributeList,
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

    static async addAttribute(databaseName, attributeData, token) {
        try {
            const response = await axios.post(`${AttributeService.BASE_URL}/admin/addAttribute`, attributeData,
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

    static async getAttributeUsageStatus(databaseName, attributeId, token) {
        try {
            const response = await axios.get(`${AttributeService.BASE_URL}/admin/attribute-usage-status/${attributeId}`,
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

export default AttributeService;
