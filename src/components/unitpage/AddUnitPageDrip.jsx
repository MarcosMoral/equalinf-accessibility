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

//
import CssBaseline from '@mui/material/CssBaseline';
import Stack from '@mui/material/Stack';
import MuiCard from '@mui/material/Card';
import { styled } from '@mui/material/styles';
import FormControl from '@mui/material/FormControl'
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';

const SignInContainer = styled(Stack)(({ theme }) => ({
    padding: 20,
    marginTop: '10vh',

    '&::before': {
        content: '""',
        display: 'block',
        position: 'absolute',
        zIndex: -1,
        inset: 0,
        backgroundImage:
            'radial-gradient(ellipse at 50% 50%, hsl(210, 100%, 97%), hsl(0, 0%, 100%))',
        backgroundRepeat: 'no-repeat',
        ...theme.applyStyles('dark', {
            backgroundImage:
                'radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))',
        }),
    },
}));

const Card = styled(MuiCard)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    alignSelf: 'center',
    width: '800px',
    padding: theme.spacing(12),
    gap: theme.spacing(2),
    margin: 'auto',
    [theme.breakpoints.up('sm')]: {
        maxWidth: '800px',
    },
    boxShadow:
        'hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px',
    ...theme.applyStyles('dark', {
        boxShadow:
            'hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px',
    }),
}));
//

const initialData = {
    unit_name: '',
    user: null,
    userList: []
}

function RegistrationPage() {
    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [unitData, setUnitData] = useState(initialData);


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

    const [errorMessage, setErrorMessage] = useState('');
    const [enableU, setEnableU] = useState(false);
    const [enableE, setEnableE] = useState(false);
    const [enableP, setEnableP] = useState(false);
    const [enableR, setEnableR] = useState(false);
    
    const [executionCount, setExecutionCount] = useState(0); // Inicializamos el contador

    const [userError, setUserError] = React.useState(false);
    const [userErrorMessage, setUserErrorMessage] = React.useState('');
    const [emailError, setEmailError] = React.useState(false);
    const [emailErrorMessage, setEmailErrorMessage] = React.useState('');
    const [passwordError, setPasswordError] = React.useState(false);
    const [passwordErrorMessage, setPasswordErrorMessage] = React.useState('');
    const [roleError, setRoleError] = React.useState(false);
    const [roleErrorMessage, setRoleErrorMessage] = React.useState('');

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
