import axios from "axios";

class AttributeService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllAttributes(token) {
        try {
            const response = await axios.get(`${AttributeService.BASE_URL}/user/get-all-attributes`,
                {
                    headers: { Authorization: `Bearer ${token}` }
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async deleteAttribute(attributeId, token) {
        try {
            const response = await axios.delete(`${AttributeService.BASE_URL}/admin/delete-attribute/${attributeId}`,
                {
                    headers: { Authorization: `Bearer ${token}` }
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async getAttributeById(attributeId, token) {
        try {
            const response = await axios.get(`${AttributeService.BASE_URL}/admin/get-attributeById/${attributeId}`,
                {
                    headers: { Authorization: `Bearer ${token}` }
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async updateAttribute(attributeId, attributeData, token) {
        try {
            const response = await axios.put(`${AttributeService.BASE_URL}/admin/update-attribute/${attributeId}`, attributeData,
                {
                    headers: { Authorization: `Bearer ${token}` }
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async updateAll(attributeList, token) {
        try {
            const response = await axios.put(`${AttributeService.BASE_URL}/admin/update-all-attributes`, attributeList,
                {
                    headers: { Authorization: `Bearer ${token}` }
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async addAttribute(attributeData, token) {
        try {
            const response = await axios.post(`${AttributeService.BASE_URL}/admin/addAttribute`, attributeData,
                {
                    headers: { Authorization: `Bearer ${token}` }
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async getAttributeUsageStatus(attributeId, token) {
        try {
            const response = await axios.get(`${AttributeService.BASE_URL}/admin/attribute-usage-status/${attributeId}`,
                {
                    headers: { Authorization: `Bearer ${token}` }
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }
    
}

export default AttributeService;
