import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import UnitService from '../service/UnitService';
import UserService from '../service/UserService';

import TextField from '@mui/material/TextField';

import Box from '@mui/material/Box';
import { Typography } from "@mui/material";
import Grid from '@mui/material/Grid2';

import Button from '@mui/material/Button';

import Autocomplete from '@mui/material/Autocomplete';

function UpdateUnit() {
    const navigate = useNavigate();
    const { unitId } = useParams();

    const [users, setUsers] = useState([]);
    const [unitData, setUnitData] = useState({
        unit_name: '',
        responsible: null,
        authorizedUsers: []
    });
    

    useEffect(() => {
        fetchunitDataById(unitId); // Pass the unitId to fetchunitDataById
        fetchUsers();
    }, [unitId]); //wheen ever there is a chane in unitId, run this

    const fetchunitDataById = async (unitId) => {
        try {
            const token = localStorage.getItem('token');
            const response = await UnitService.getUnitById(unitId, token); // Pass unitId to getunitById
            const { unit_name, responsible, authorizedUsers } = response.unit;
            setUnitData({ unit_name, responsible, authorizedUsers });
        } catch (error) {
            console.error('Error fetching unit data:', error);
        }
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

    const handleInputChangeName = (e) => {
        setUnitData((prevUnitData) => ({
            ...prevUnitData,
            unit_name: e.target.value
        }));
    };
    const handleResponsibleChange = (_event, newValue) => {
        const confirmChange = window.confirm('¿Seguro que quieres transferir la responsabilidad de la unidad a ' + newValue.username + '?');
        if (confirmChange) {
            setUnitData((prevUnitData) => ({
                ...prevUnitData,
                responsible: newValue
            }));
            setUnitData((prevUnitData) => ({
                ...prevUnitData,
                authorizedUsers: prevUnitData.authorizedUsers.filter(user => user.username !== newValue.username)
            }));
        }
    };

    const handleAuthorizedUsersChange = (_event, newValue) => {
        setUnitData((prevUnitData) => ({
            ...prevUnitData,
            authorizedUsers: newValue
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log(unitData.authorizedUsers)
        try {
            const confirm = window.confirm('¿Estas seguro de los cambios?');
            if (confirm) {
                const token = localStorage.getItem('token');
                const res = await UnitService.updateUnit(unitId, unitData, token);
                console.log(res)
                // Redirect to profile page or display a success message
                navigate("/admin/unit-management")
            }

        } catch (error) {
            console.error('Error updating unit profile:', error);
            alert(error)
        }
    };

    return (
        <div className="auth-container">
            <form>
                <Box sx={{ flexGrow: 1 }} display={"flex"} flexDirection={"column"} alignItems="center" justifyContent={"center"} >
                    <Typography variant="h2" textAlign="center">Update unit</Typography>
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
                                disableClearable
                                options={users}
                                getOptionLabel={(option) => option.username || 'No username'}
                                renderInput={(params) => <TextField {...params} label="Responsable" />}
                                fullWidth
                                value={unitData.responsible}
                                onChange={handleResponsibleChange}
                            />
                        </Grid>
                        <Grid size={80}>
                            <Autocomplete
                                multiple
                                disableCloseOnSelect
                                filterSelectedOptions
                                options={users.filter((user) => !unitData.authorizedUsers.some((authorizedUser) => authorizedUser.id === user.id) && user.id !== unitData.responsible?.id)}
                                getOptionLabel={(option) => option.username || 'No username'}
                                renderInput={(params) => <TextField {...params} label="Usuarios Autorizados" />}
                                fullWidth
                                value={unitData.authorizedUsers}
                                onChange={handleAuthorizedUsersChange}
                            />
                        </Grid>
                        <Grid size={80}>
                            <Button fullWidth variant="contained" onClick={handleSubmit}>Update</Button>
                        </Grid>
                    </Grid>
                </Box>
            </form>
        </div>
    );
}

export default UpdateUnit;
