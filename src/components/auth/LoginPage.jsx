import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
import UserService from "../service/UserService";

import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Input from '@mui/material/Input';


function LoginPage(){
const [username, setUsername] = useState('')
const [password, setPassword] = useState('')
const [error, setError] = useState('')
const navigate = useNavigate();

async function handleSubmitFunc(e) {
    e.preventDefault();

    try {
        const userData = await UserService.login(username, password)
        console.log(userData)
        if (userData.token) {
            localStorage.setItem('token', userData.token)
            localStorage.setItem('role', userData.role)
            navigate('/profile')
            window.location.reload()
        }else{
            setError(userData.error)
        }
        
    } catch (error) {
        console.log("Fallo Catch")
        console.log(error)
        setError(error.message)
        setTimeout(()=>{
            setError('');
        }, 5000);
    }
}

const handleSubmit = async (e) => { 
    handleSubmitFunc(e);    
}


    return(
        <div className="auth-container">
            <h2>Login</h2>
            {error && <p className="error-message">{error}</p>}
            <form>
                <div className="form-group">
                    <label>Username: </label>
                    <input type="username" value={username} onChange={(e) => setUsername(e.target.value)} />
                </div>
                <div className="form-group">
                    <label>Password: </label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
            </form>
            <Button variant="contained" onClick={handleSubmitFunc}>Iniciar Sesión</Button>
        </div>
    )

}

export default LoginPage;