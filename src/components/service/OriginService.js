import axios from "axios";

class OriginService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllOrigins(token) {
        try {
            const response = await axios.get(`${OriginService.BASE_URL}/user/get-all-origins`, 
            {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (err) {
            throw err;
        }
    }
}

export default OriginService;