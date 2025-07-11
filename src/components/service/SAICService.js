import axios from "axios";

class SAICService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllDatabases(token) {
        try {
            const response = await axios.get(`${SAICService.BASE_URL}/admin/get-all-databases`,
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
            const response = await axios.get(`${SAICService.BASE_URL}/user/get-all-databases-deployed`,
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
            const response = await axios.get(`${SAICService.BASE_URL}/user/get-all-databases-closed`,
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
            const response = await axios.post(`${SAICService.BASE_URL}/admin/migrate`, databaseData,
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
            const response = await axios.post(`${SAICService.BASE_URL}/admin/toDeployed`, dbData,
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
            const response = await axios.post(`${SAICService.BASE_URL}/admin/toClosed`, dbData,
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
            const response = await axios.delete(`${SAICService.BASE_URL}/admin/purge`,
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
            const response = await axios.put(`${SAICService.BASE_URL}/admin/change-version`, dbData,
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