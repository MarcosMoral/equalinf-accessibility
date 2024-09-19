import axios from "axios";

class UnitService{
    static BASE_URL = "http://localhost:8081"


    static async getAllUnits(token){
        try{
            const response = await axios.get(`${UnitService.BASE_URL}/user/get-all-units`, 
            {
                headers: {Authorization: `Bearer ${token}`}
            })
            return response.data;
        }catch(err){
            throw err;
        }
    }

    static async getUnitsByName(unit_name, token){
        try{
            const response = await axios.get(`${UnitService.BASE_URL}/user/get-units/${unit_name}`, 
            {
                headers: {Authorization: `Bearer ${token}`}
            })
            return response.data;
        }catch(err){
            throw err;
        }
    }

    static async deleteUnit(unitId, token){
        try{
            const response = await axios.delete(`${UnitService.BASE_URL}/admin/delete-unit/${unitId}`, 
            {
                headers: {Authorization: `Bearer ${token}`}
            })
            return response.data;
        }catch(err){
            throw err;
        }
    }

    static async getUnitById(unitId, token){
        try{
            const response = await axios.get(`${UnitService.BASE_URL}/admin/get-unitById/${unitId}`, 
            {
                headers: {Authorization: `Bearer ${token}`}
            })
            return response.data;
        }catch(err){
            throw err;
        }
    }

    static async updateUnit(unitId, unitData, token){
        try{
            const response = await axios.put(`${UnitService.BASE_URL}/admin/update-unit/${unitId}`, unitData,
            {
                headers: {Authorization: `Bearer ${token}`}
            })
            return response.data;
        }catch(err){
            throw err;
        }
    }

    static async addUnit(unitData, token){
        try{
            const response = await axios.post(`${UnitService.BASE_URL}/admin/addUnit`, unitData, 
            {
                headers: {Authorization: `Bearer ${token}`}
            })
            return response.data;
        }catch(err){
            throw err;
        }
    }

}

export default UnitService;