import axios from "axios";

class SAICService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllDatabases(token) {
        try {
            const response = await axios.get(`${SAICService.BASE_URL}/admin/database`,
                {
                    headers: { Authorization: `Bearer ${token}` },
                    withCredentials: true
                })
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async getAllDatabasesDeployed(token) {
        try {
            const response = await axios.get(`${SAICService.BASE_URL}/user/database-deployed`,
                {
                    headers: { Authorization: `Bearer ${token}` },
                    withCredentials: true
                })
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async getAllDatabasesClosed(token) {
        try {
            const response = await axios.get(`${SAICService.BASE_URL}/user/database-closed`,
                {
                    headers: { Authorization: `Bearer ${token}` },
                    withCredentials: true
                })
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async migrateDatabase(databaseData, token) {
        try {
            const response = await axios.post(`${SAICService.BASE_URL}/admin/database`, databaseData,
                {
                    headers: { Authorization: `Bearer ${token}` },
                    withCredentials: true
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async changeToDeployed(dbData, token) {
        try {
            const response = await axios.put(`${SAICService.BASE_URL}/admin/database-deployed`, dbData,
                {
                    headers: { Authorization: `Bearer ${token}` },
                    withCredentials: true
                })
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async changeToClosed(dbData, token) {
        try {
            const response = await axios.put(`${SAICService.BASE_URL}/admin/database-closed`, dbData,
                {
                    headers: { Authorization: `Bearer ${token}` },
                    withCredentials: true
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async purgeDatabase(dbData, token) {
        try {
            const response = await axios.delete(`${SAICService.BASE_URL}/admin/database`,
                {
                    data: dbData,
                    headers: { Authorization: `Bearer ${token}` },
                    withCredentials: true
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async changeVersion(dbData, token) {
        try {
            const response = await axios.put(`${SAICService.BASE_URL}/admin/database`, dbData,
                {
                    headers: { Authorization: `Bearer ${token}` },
                    withCredentials: true
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

}

export default SAICService;