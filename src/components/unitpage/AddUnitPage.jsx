import React, { useState, useEffect } from 'react';
import UserService from '../service/UserService';
import { useNavigate } from 'react-router-dom';

import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

import Box from '@mui/material/Box';
import { Typography } from "@mui/material";
import Grid from '@mui/material/Grid2';

import Button from '@mui/material/Button';
import UnitService from '../service/UnitService';

function RegistrationPage() {
    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [unitData, setUnitData] = useState({
        unit_name: '',
        user: null,
        userList: []
    });


    const handleInputChangeName = (e) => {
        setUnitData((prevUnitData) => ({
            ...prevUnitData,
            unit_name: e.target.value
        }));
    };
    const handleResponsibleChange = (_event, newValue) => {
        setUnitData((prevUnitData) => ({
            ...prevUnitData,
            user: newValue
        }));
    };

    const handleAuthorizedUsersChange = (_event, newValue) => {
        setUnitData((prevUnitData) => ({
            ...prevUnitData,
            userList: newValue
        }));
    };

    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem('token'); // Retrieve the token from localStorage
            const response = await UserService.getAllUsers(token);
            setUsers(response.userList); // Assuming the list of users is under the key 'userList'
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);


    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const res = await UnitService.addUnit(unitData, token);
            console.log(res)
            // Clear the form fields after successful registration

            if (res.error) {
                alert('Error: ' + res.error);
            } else {
                // Clear the form fields after successful registration
                setUnitData({
                    unit_name: '',
                    responsible: {},
                    userList: []
                });
                alert('Registro realizado con éxito');
                navigate('/admin/unit-management');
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
                    <Typography variant="h2" textAlign="center">Añadir unidad</Typography>
                    <Grid container spacing={2}>
                        <Grid size={80}>
                            <TextField
                                fullWidth
                                id="name"
                                label="Nombre"
                                variant="outlined"
                                value={unitData.unit_name}
                                onChange={handleInputChangeName}
                                sx={{
                                    '& input': {
                                        height: '3.5em', // Ajusta la altura manual, corregir en un futuro
                                        boxSizing: 'border-box'
                                    }
                                }}
                            />
                        </Grid>
                        <Grid size={80}>
                            <Autocomplete
                                options={users}
                                getOptionLabel={(option) => option.username || 'No username'}
                                renderInput={(params) => <TextField {...params} label="Responsable" />}
                                fullWidth
                                value={unitData.user}
                                onChange={handleResponsibleChange}
                            />
                        </Grid>
                        <Grid size={80}>
                            <Autocomplete
                                multiple
                                disableCloseOnSelect
                                filterSelectedOptions
                                options={users.filter((user) => user.id !== unitData.user?.id)}
                                getOptionLabel={(option) => option.username || 'No username'}
                                renderInput={(params) => <TextField {...params} label="Usuarios Autorizados" />}
                                fullWidth
                                value={unitData.userList}
                                onChange={handleAuthorizedUsersChange}
                            />
                        </Grid>
                        <Grid size={80}>
                            <Button fullWidth variant="contained" onClick={handleSubmit}>ADD</Button>
                        </Grid>
                    </Grid>
                </Box>
            </form>
        </div>
    );
}

export default RegistrationPage;
