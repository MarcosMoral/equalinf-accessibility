import axios from "axios";

class PossibleValueService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllPossibleValues(token) {
        try {
            const response = await axios.get(`${PossibleValueService.BASE_URL}/user/get-all-possibleValues`, 
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async deletePossibleValue(possibleValueId, token) {
        try {
            const response = await axios.delete(`${PossibleValueService.BASE_URL}/admin/delete-possibleValue/${possibleValueId}`, 
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async getPossibleValueById(possibleValueId, token) {
        try {
            const response = await axios.get(`${PossibleValueService.BASE_URL}/admin/get-possibleValueById/${possibleValueId}`, 
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async updatePossibleValue(possibleValueId, possibleValueData, token) {
        try {
            const response = await axios.put(`${PossibleValueService.BASE_URL}/admin/update-possibleValue/${possibleValueId}`, possibleValueData,
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async addPossibleValue(possibleValueData, token) {
        try {
            const response = await axios.post(`${PossibleValueService.BASE_URL}/admin/addPossibleValue`, possibleValueData, 
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }
}

export default PossibleValueService;