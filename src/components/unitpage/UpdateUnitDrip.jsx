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

//
import CssBaseline from '@mui/material/CssBaseline';
import Stack from '@mui/material/Stack';
import MuiCard from '@mui/material/Card';
import { styled } from '@mui/material/styles';
import FormControl from '@mui/material/FormControl'
//

const SignInContainer = styled(Stack)(({ theme }) => ({
    padding: 20,
    marginTop: '8vh',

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
    responsible: null,
    authorizedUsers: []
}

function UpdateUnit() {
    const navigate = useNavigate();
    const { unitId } = useParams();

    const [users, setUsers] = useState([]);
    const [unitData, setUnitData] = useState(initialData);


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
        console.log(unitData.authorizedUsers)
        if (!enableN || !enableU) return;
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
                                    label="Usuarios Autorizados" />}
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

export default UpdateUnit;
