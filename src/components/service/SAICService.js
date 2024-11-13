import axios from "axios";

class SAICService{
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllDatabases(token){
        try{
            const response = await axios.get(`${SAICService.BASE_URL}/admin/get-all-databases`, 
            {
                headers: {Authorization: `Bearer ${token}`}
            })
            return response.data;
        }catch(err){
            throw err;
        }
    }

    static async migrateDatabase(year, originalDatabaseName, token) {
        try {
            const response = await axios.post(`${SAICService.BASE_URL}/admin/migrate/${year}/${originalDatabaseName}`,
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