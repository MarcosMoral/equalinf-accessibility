import axios from "axios";

class SAICService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllDatabases(token) {
        try {
            const response = await axios.get(`${SAICService.BASE_URL}/admin/get-all-databases`,
                {
                    headers: { Authorization: `Bearer ${token}` }
                })
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async migrateDatabase(databaseData, token) {
        try {
            const response = await axios.post(`${SAICService.BASE_URL}/admin/migrate`, databaseData,
                {
                    headers: { Authorization: `Bearer ${token}` }
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async switchDatabase(databaseName, token) {
        try {
            const response = await axios.get(`${SAICService.BASE_URL}/admin/switch/${databaseName}`,
                {
                    headers: { Authorization: `Bearer ${token}` }
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async changeToDeployed(databaseName, token){
        try{
            const response = await axios.post(`${SAICService.BASE_URL}/admin/toDeployed/${databaseName}`,
            {
                headers: {Authorization: `Bearer ${token}`}
            })
            return response.data;
        }catch(err){
            throw err;
        }
    }

    static async changeToClosed(databaseName, token) {
        try {
            const response = await axios.post(`${SAICService.BASE_URL}/admin/toClosed/${databaseName}`,
                {
                    headers: { Authorization: `Bearer ${token}` }
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

}

export default SAICService;