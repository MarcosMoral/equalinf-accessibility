import axios from "axios";

class UserService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async login(username, password) {
        try {
            const response = await axios.post(`${UserService.BASE_URL}/auth/login`, { username, password })
            return response.data;

        } catch (err) {
            throw err;
        }
    }

    static async register(databaseName, userData, token) {
        try {
            const response = await axios.post(`${UserService.BASE_URL}/admin/register`, userData,
                {
                    params: { databaseName: databaseName },
                    headers: { Authorization: `Bearer ${token}` },
                    withCredentials: true
                })
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async getAllUsers(databaseName, token) {
        try {
            const response = await axios.get(`${UserService.BASE_URL}/admin/get-all-users`,
                {
                    params: { databaseName: databaseName },
                    headers: { Authorization: `Bearer ${token}` },
                    withCredentials: true
                })
            return response.data;
        } catch (err) {
            throw err;
        }
    }


    static async getYourProfile(token) {
        try {
            const response = await axios.get(`${UserService.BASE_URL}/user/get-profile`,
                {
                    headers: { Authorization: `Bearer ${token}` },
                    withCredentials: true
                })
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async getUserById(databaseName, userId, token) {
        try {
            const response = await axios.get(`${UserService.BASE_URL}/admin/get-userById/${userId}`,
                {
                    params: { databaseName: databaseName },
                    headers: { Authorization: `Bearer ${token}` },
                    withCredentials: true
                })
            return response.data;
        } catch (err) {
            throw err;
        }
    }


    static async deleteUser(databaseName, userId, token) {
        try {
            const response = await axios.delete(`${UserService.BASE_URL}/admin/delete/${userId}`,
                {
                    params: { databaseName: databaseName },
                    headers: { Authorization: `Bearer ${token}` },
                    withCredentials: true
                })
            return response.data;
        } catch (err) {
            throw err;
        }
    }


    static async updateUser(databaseName, userId, userData, token) {
        try {
            const response = await axios.put(`${UserService.BASE_URL}/admin/update/${userId}`, userData,
                {
                    params: { databaseName: databaseName },
                    headers: { Authorization: `Bearer ${token}` },
                    withCredentials: true
                })
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    /**AUTHENTICATION CHECKER */
    static logout() {
        localStorage.clear()
        /*localStorage.removeItem('token')
        localStorage.removeItem('role')
        localStorage.removeItem('databaseName')
        localStorage.removeItem('state')
        localStorage.removeItem('instanceSelection')
        */
    }

    static isAuthenticated() {
        const token = localStorage.getItem('token');
        if (!token) return false;

        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            const isExpired = payload.exp < Date.now() / 1000;
            return !isExpired;
        } catch (e) {
            return false;
        }
    }

    static isAdmin() {
        const role = localStorage.getItem('role')
        return (role === 'Administrador' || role === 'Super-Administrador')
    }

    static isUser() {
        const role = localStorage.getItem('role')
        return role === 'Usuario'
    }

    static adminOnly() {
        return this.isAuthenticated() && this.isAdmin();
    }

}

export default UserService;