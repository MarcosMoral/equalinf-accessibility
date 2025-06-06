import axios from "axios";

class PossibleValueService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllPossibleValues(databaseName, token) {
        try {
            const response = await axios.get(`${PossibleValueService.BASE_URL}/user/get-all-possible-values`, 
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
            const response = await axios.delete(`${PossibleValueService.BASE_URL}/admin/delete-possible-value/${possibleValueId}`, 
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
            const response = await axios.get(`${PossibleValueService.BASE_URL}/admin/get-possible-valueById/${possibleValueId}`, 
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
            const response = await axios.put(`${PossibleValueService.BASE_URL}/admin/update-possible-value/${possibleValueId}`, possibleValueData,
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
            const response = await axios.post(`${PossibleValueService.BASE_URL}/admin/addPossibleValue`, possibleValueData, 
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