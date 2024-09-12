import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import UserService from "../service/UserService";

import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid2';



function LoginPage() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate();

    async function handleSubmitFunc(e) {
        e.preventDefault();

        try {
            const userData = await UserService.login(username, password)
            if (userData.token) {
                localStorage.setItem('token', userData.token)
                localStorage.setItem('role', userData.role)
                navigate('/profile')
                window.location.reload()
            } else {
                setError(userData.error)
            }

        } catch (error) {
            console.log("Fallo Catch")
            console.log(error)
            setError(error.message)
            setTimeout(() => {
                setError('');
            }, 5000);
        }
    }

    const handleSubmit = async (e) => {
        handleSubmitFunc(e);
    }


    return (
        <div className="auth-container">
            <h2>Login</h2>
            <form>
                <Box sx={{ flexGrow: 1 }}>
                    <Grid container spacing={2}>
                        <Grid size={80}>
                            {error && <p className="error-message">{error}</p>}
                        </Grid>
                        <Grid size={80}>
                            <TextField
                                fullWidth
                                id="username"
                                label="Usuario"
                                variant="outlined"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                        </Grid>
                        <Grid size={80}>
                            <TextField
                                fullWidth
                                id="password"
                                label="Contraseña"
                                type="password"
                                variant="outlined"
                                autoComplete="current-password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </Grid>
                        <Grid size={80}>
                            <Button fullWidth variant="contained" onClick={handleSubmit}>Iniciar Sesión</Button>
                        </Grid>
                    </Grid>
                </Box>
            </form>
        </div>
    )

}

export default LoginPage;