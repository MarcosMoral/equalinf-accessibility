import axios from "axios";

class UnitService{
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;


    static async getAllUnits(databaseName, token){
        try{
            const response = await axios.get(`${UnitService.BASE_URL}/user/get-all-units`, 
            {
                params: {databaseName: databaseName},
                headers: {Authorization: `Bearer ${token}`},
                withCredentials: true
            })
            return response.data;
        }catch(err){
            throw err;
        }
    }

    static async deleteUnit(databaseName, unitId, token){
        try{
            const response = await axios.delete(`${UnitService.BASE_URL}/admin/delete-unit/${unitId}`, 
            {
                params: {databaseName: databaseName},
                headers: {Authorization: `Bearer ${token}`},
                withCredentials: true
            })
            return response.data;
        }catch(err){
            throw err;
        }
    }

    static async getUnitById(databaseName, unitId, token){
        try{
            const response = await axios.get(`${UnitService.BASE_URL}/admin/get-unitById/${unitId}`, 
            {
                params: {databaseName: databaseName},
                headers: {Authorization: `Bearer ${token}`},
                withCredentials: true
            })
            return response.data;
        }catch(err){
            throw err;
        }
    }

    static async updateUnit(databaseName, unitId, unitData, token){
        try{
            const response = await axios.put(`${UnitService.BASE_URL}/admin/update-unit/${unitId}`, unitData,
            {
                params: {databaseName: databaseName},
                headers: {Authorization: `Bearer ${token}`},
                withCredentials: true
            })
            return response.data;
        }catch(err){
            throw err;
        }
    }

    static async addUnit(databaseName, unitData, token){
        try{
            const response = await axios.post(`${UnitService.BASE_URL}/admin/addUnit`, unitData, 
            {
                params: {databaseName: databaseName},
                headers: {Authorization: `Bearer ${token}`},
                withCredentials: true
            })
            return response.data;
        }catch(err){
            throw err;
        }
    }

}

export default UnitService;