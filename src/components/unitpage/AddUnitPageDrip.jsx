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
    padding: 16,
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

    useEffect(() => {
        if (executionCount < 4) {  // Solo ejecuta la lógica a partir de la novena ejecución
            // Si es la primera renderización, no hacemos nada y cambiamos el flag
            setExecutionCount(prevCount => prevCount + 1);
            return;
        }
        validateFormName();
    }, [unitData.unit_name]);
    useEffect(() => {
        if (executionCount < 4) {  // Solo ejecuta la lógica a partir de la novena ejecución
            // Si es la primera renderización, no hacemos nada y cambiamos el flag
            setExecutionCount(prevCount => prevCount + 1);
            return;
        }
        validateFormUser();
    }, [unitData.user]);


    const validateFormName = () => {
        let errorText = '';
        if (!unitData.unit_name.trim()) {
            errorText += 'Es obligatorio indicar un nombre.';
            setNameError(true)
        } else { setNameError(false) }
        setNameErrorMessage(errorText)
        setEnableN(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormUser = () => {
        let errorText = '';
        if (!unitData.user) {
            errorText += 'Es obligatorio indicar un Responsable.';
            setUserError(true)
        } else { setUserError(false) }
        setUserErrorMessage(errorText)
        setEnableU(!errorText); // Habilita el botón si no hay mensajes de error
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!enableN || !enableU) return;
        try {
            const token = localStorage.getItem('token');
            const res = await UnitService.addUnit(unitData, token);
            console.log(res)
            // Clear the form fields after successful registration

            if (res.error) {
                setErrorMessage(res.error);
            } else {
                setErrorMessage('');
                // Clear the form fields after successful registration
                setUnitData({
                    unit_name: '',
                    responsible: {},
                    userList: []
                });
                //alert('Registro realizado con éxito');
                navigate('/admin/unit-management');
            }

        } catch (error) {
            setErrorMessage('Error al registrar la Unidad');
            console.error(error);
        }
    };

    const [errorMessage, setErrorMessage] = useState('');

    const [enableN, setEnableN] = useState(false);
    const [enableU, setEnableU] = useState(false);


    const [executionCount, setExecutionCount] = useState(0); // Inicializamos el contador


    const [nameError, setNameError] = React.useState(false);
    const [nameErrorMessage, setNameErrorMessage] = React.useState('');
    const [userError, setUserError] = React.useState(false);
    const [userErrorMessage, setUserErrorMessage] = React.useState('');



    return (
        <div className="auth-container">
            <CssBaseline enableColorScheme />
            <SignInContainer direction="column" justifyContent="space-between">
                <Card variant="outlined">
                    <Typography
                        component="h1"
                        variant="h4"
                        textAlign="center"
                        sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
                    >
                        Añadir unidad
                    </Typography>
                    <Box
                        component="form"
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            width: '100%',
                            gap: 2,
                        }}
                    >
                        <FormControl>
                            <TextField
                                error={nameError}
                                helperText={nameErrorMessage}
                                required
                                fullWidth
                                id="name"
                                name="name"
                                label="Nombre"
                                variant="outlined"
                                color={nameError ? 'error' : 'primary'}

                                value={unitData.unit_name}
                                onChange={handleInputChangeName}
                            />
                        </FormControl>
                        <FormControl>
                            <Autocomplete
                                options={users}
                                getOptionLabel={(option) => option.username || 'No username'}
                                renderInput={(params) => <TextField
                                    error={userError}
                                    helperText={userErrorMessage}
                                    required
                                    {...params}
                                    id="user"
                                    name="user"
                                    label="Responsable"
                                    color={userError ? 'error' : 'primary'} />}
                                fullWidth

                                value={unitData.user}
                                onChange={handleResponsibleChange}
                            />
                        </FormControl>
                        <FormControl>
                            <Autocomplete
                                multiple
                                disableCloseOnSelect
                                filterSelectedOptions
                                options={users.filter((user) => user.id !== unitData.user?.id)}
                                getOptionLabel={(option) => option.username || 'No username'}

                                renderInput={(params) => <TextField
                                    {...params}
                                    id="list"
                                    name="list"
                                    label="Usuarios Autorizados"/>}
                                fullWidth

                                value={unitData.userList}
                                onChange={handleAuthorizedUsersChange}
                            />
                        </FormControl>
                        <FormControl>
                            {errorMessage && <Typography color="error">{errorMessage}</Typography>}
                        </FormControl>
                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            onClick={handleSubmit}
                            disabled={!enableN || !enableU} // Botón deshabilitado si el formulario no es válido
                        >
                            Añadir
                        </Button>
                    </Box>
                </Card>
            </SignInContainer>
        </div>
    );
}

export default RegistrationPage;
