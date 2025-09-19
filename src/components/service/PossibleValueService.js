import axios from "axios";

class PossibleValueService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllPossibleValues(databaseName, token) {
        try {
            const response = await axios.get(`${PossibleValueService.BASE_URL}/user/possible-value`, 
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

    static async deletePossibleValue(databaseName, possibleValueId, token) {
        try {
            const response = await axios.delete(`${PossibleValueService.BASE_URL}/admin/possible-value/${possibleValueId}`, 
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

    static async getPossibleValueById(databaseName, possibleValueId, token) {
        try {
            const response = await axios.get(`${PossibleValueService.BASE_URL}/admin/possible-value/${possibleValueId}`, 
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

    static async updatePossibleValue(databaseName, possibleValueId, possibleValueData, token) {
        try {
            const response = await axios.put(`${PossibleValueService.BASE_URL}/admin/possible-value/${possibleValueId}`, possibleValueData,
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

    static async addPossibleValue(databaseName, possibleValueData, token) {
        try {
            const response = await axios.post(`${PossibleValueService.BASE_URL}/admin/possible-value`, possibleValueData, 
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

export default PossibleValueService;