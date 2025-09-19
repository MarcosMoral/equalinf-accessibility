import axios from "axios";

class AttributeService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllAttributes(databaseName, token) {
        try {
            const response = await axios.get(`${AttributeService.BASE_URL}/user/attribute`,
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
            const response = await axios.delete(`${AttributeService.BASE_URL}/admin/attribute/${attributeId}`,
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
            const response = await axios.get(`${AttributeService.BASE_URL}/admin/attribute/${attributeId}`,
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
            const response = await axios.put(`${AttributeService.BASE_URL}/admin/attribute/${attributeId}`, attributeData,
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
            const response = await axios.put(`${AttributeService.BASE_URL}/admin/attribute`, attributeList,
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
            const response = await axios.post(`${AttributeService.BASE_URL}/admin/attribute`, attributeData,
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
            const response = await axios.get(`${AttributeService.BASE_URL}/admin/attribute-status/${attributeId}`,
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
