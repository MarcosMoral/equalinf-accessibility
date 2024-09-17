import React, { useState } from 'react';
import UserService from '../service/UserService';
import { useNavigate } from 'react-router-dom';

import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

import Box from '@mui/material/Box';
import { Typography } from "@mui/material";
import Grid from '@mui/material/Grid2';

import Button from '@mui/material/Button';

const initialData = {
    username: '',
    email: '',
    password: '',
    role: ''
}

function RegistrationPage() {
    const navigate = useNavigate();

    const roleOptions = ['Usuario', 'Administrador'];
    const [userData, setUserData] = useState(initialData);
    const { username, email, password, role } = userData;

    const [error, setError] = useState('')

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setUserData((prevUserData) => ({ ...prevUserData, [id]: value }));
    };

    const handleRoleChange = (_event, newValue) => {
        setUserData((prevUserData) => ({
            ...prevUserData,
            role: newValue || '' // Update the 'role' field with the selected value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            console.log(userData)
            // Call the register method from UserService
            const token = localStorage.getItem('token');
            const res = await UserService.register(userData, token);
            console.log(res)
            // Clear the form fields after successful registration

            if (res.error) {
                alert('Error: '+ res.error);
                setError(userData.error)
            } else {
                // Clear the form fields after successful registration
                setUserData({
                    username: '',
                    email: '',
                    password: '',
                    role: ''
                });
                alert('Registro realizado con éxito');
                navigate('/admin/user-management');
            }

        } catch (error) {
            console.error('Error registering user:', error);
            alert('An error occurred while registering user' + error);
        }
    };

    return (
        <div className="auth-container">
            <form>
                <Box sx={{ flexGrow: 1 }} display={"flex"} flexDirection={"column"} alignItems="center" justifyContent={"center"} >
                    <Typography variant="h2" textAlign="center">Registro</Typography>
                    <Grid container spacing={2}>
                        <Grid size={80}>
                            <TextField
                                required
                                fullWidth
                                id="username"
                                label="Usuario"
                                variant="outlined"
                                value={username}
                                onChange={handleInputChange}
                                sx={{
                                    '& input': {
                                        height: '3.5em', // Ajusta la altura manual, revisar en un futuro
                                        boxSizing: 'border-box'
                                    }
                                }}
                            />
                        </Grid>
                        <Grid size={80}>
                            <TextField
                                required
                                fullWidth
                                id="email"
                                label="Email"
                                variant="outlined"
                                value={email}
                                onChange={handleInputChange}
                                sx={{
                                    '& input': {
                                        height: '3.5em', // Ajusta la altura manual, revisar en un futuro
                                        boxSizing: 'border-box'
                                    }
                                }}
                            />
                        </Grid>
                        <Grid size={80}>
                            <TextField
                                required
                                fullWidth
                                id="password"
                                label="Contraseña"
                                variant="outlined"
                                value={password}
                                onChange={handleInputChange}
                                sx={{
                                    '& input': {
                                        height: '3.5em', // Ajusta la altura manual, revisar en un futuro
                                        boxSizing: 'border-box'
                                    }
                                }}
                            />
                        </Grid>
                        <Grid size={80}>
                            <Autocomplete
                                options={roleOptions}
                                renderInput={(params) => <TextField required {...params} label="Rol" />}
                                fullWidth
                                value={role}
                                onChange={handleRoleChange}
                            />
                        </Grid>
                        <Grid size={80}>
                            <Button fullWidth variant="contained" onClick={handleSubmit}>Añadir</Button>
                        </Grid>
                    </Grid>
                </Box>
            </form>
        </div>
    );
}

export default RegistrationPage;
