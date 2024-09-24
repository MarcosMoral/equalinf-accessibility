import React, { useState, useEffect, useRef } from 'react';
import UserService from '../service/UserService';
import { useNavigate } from 'react-router-dom';

import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

import Box from '@mui/material/Box';
import { Typography } from "@mui/material";
import Grid from '@mui/material/Grid2';

import Button from '@mui/material/Button';

//
import Checkbox from '@mui/material/Checkbox';
import CssBaseline from '@mui/material/CssBaseline';
import FormControlLabel from '@mui/material/FormControlLabel';
import Divider from '@mui/material/Divider';
import FormLabel from '@mui/material/FormLabel';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import MuiCard from '@mui/material/Card';
import { styled } from '@mui/material/styles';
import FormControl from '@mui/material/FormControl'
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
//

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

    const [errorMessage, setErrorMessage] = useState('');
    const [enableU, setEnableU] = useState(false);
    const [enableE, setEnableE] = useState(false);
    const [enableP, setEnableP] = useState(false);
    const [enableR, setEnableR] = useState(false);


    // Manejar cambios en los campos del formulario
    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setUserData((prevUserData) => ({ ...prevUserData, [id]: value }));
    };
    const handleImputChangeRole = (_event, newValue) => {
        setUserData((prevUserData) => ({
            ...prevUserData,
            role: newValue || '' // Update the 'role' field with the selected value
        }));
    };

    const [executionCount, setExecutionCount] = useState(0); // Inicializamos el contador



    // Función para validar el formulario dinámicamente
    useEffect(() => {
        if (executionCount < 8) {  // Solo ejecuta la lógica a partir de la novena ejecución
            // Si es la primera renderización, no hacemos nada y cambiamos el flag
            setExecutionCount(prevCount => prevCount + 1);
            return;
        }
        validateFormUser();
    }, [username]);
    useEffect(() => {
        if (executionCount < 8) {  // Solo ejecuta la lógica a partir de la novena ejecución
            // Si es la primera renderización, no hacemos nada y cambiamos el flag
            setExecutionCount(prevCount => prevCount + 1);
            return;
        }
        validateFormEmail();
    }, [email]);
    useEffect(() => {
        if (executionCount < 8) {  // Solo ejecuta la lógica a partir de la novena ejecución
            // Si es la primera renderización, no hacemos nada y cambiamos el flag
            setExecutionCount(prevCount => prevCount + 1);
            return;
        }
        validateFormPassword();
    }, [password]);
    useEffect(() => {
        if (executionCount < 8) {  // Solo ejecuta la lógica a partir de la novena ejecución
            // Si es la primera renderización, no hacemos nada y cambiamos el flag
            setExecutionCount(prevCount => prevCount + 1);
            return;
        }
        validateFormRole();
    }, [role]);



    const validateFormUser = () => {
        let errorText = '';
        if (!username.trim()) {
            errorText += 'Es obligatorio indicar un nombre. ';
            setUserError(true)
        } else { setUserError(false) }
        setUserErrorMessage(errorText)
        setEnableU(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormEmail = () => {
        let errorText = '';
        if (!email.trim()) {
            errorText += 'Es obligatorio indicar un correo electrónico. ';
            setEmailError(true)
        } else if (!email.endsWith('@upm.es') && !email.endsWith('@alumnos.upm.es')) {
            errorText += 'El correo electrónico no es válido. ';
            setEmailError(true)
        } else { setEmailError(false) }
        setEmailErrorMessage(errorText)
        setEnableE(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormPassword = () => {
        let errorText = '';
        if (!password.trim()) {
            errorText += 'Es obligatorio indicar una contraseña. ';
            setPasswordError(true)
        } else { setPasswordError(false) }
        setPasswordErrorMessage(errorText)
        setEnableP(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormRole = () => {
        let errorText = '';
        if (!role.trim()) {
            errorText += 'Es obligatorio seleccionar un rol. ';
            setRoleError(true)
        } else { setRoleError(false) }
        setRoleErrorMessage(errorText)
        setEnableR(!errorText); // Habilita el botón si no hay mensajes de error
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validación final antes de enviar
        if (!enableU || !enableE || !enableP || !enableR) return;

        try {
            console.log(userData)
            // Call the register method from UserService
            const token = localStorage.getItem('token');
            const res = await UserService.register(userData, token);
            console.log(res);
            if (res.error) {
                //alert('Error: ' + res.error);
                setErrorMessage(res.error);
            } else {
                // Limpiar errores previos si todo va bien
                setErrorMessage('');
                // Clear the form fields after successful registration
                setUserData({
                    username: '',
                    email: '',
                    password: '',
                    role: ''
                });
                //alert('Registro realizado con éxito');
                navigate('/admin/user-management');
            }
        } catch (error) {
            setErrorMessage('Error al registrar el usuario');
            console.error(error);
        }
    };

    const [userError, setUserError] = React.useState(false);
    const [userErrorMessage, setUserErrorMessage] = React.useState('');
    const [emailError, setEmailError] = React.useState(false);
    const [emailErrorMessage, setEmailErrorMessage] = React.useState('');
    const [passwordError, setPasswordError] = React.useState(false);
    const [passwordErrorMessage, setPasswordErrorMessage] = React.useState('');
    const [roleError, setRoleError] = React.useState(false);
    const [roleErrorMessage, setRoleErrorMessage] = React.useState('');

    const [showPassword, setShowPassword] = React.useState(false);

    const handleClickShowPassword = () => setShowPassword((show) => !show);

    const handleMouseDownPassword = (event) => {
        event.preventDefault();
    };

    const handleMouseUpPassword = (event) => {
        event.preventDefault();
    };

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
                        Registro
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
                                error={userError}
                                helperText={userErrorMessage}
                                required
                                fullWidth
                                id="username"
                                name="username"
                                label="Usuario"
                                variant="outlined"
                                color={userError ? 'error' : 'primary'}

                                value={username}
                                onChange={handleInputChange}
                            />
                        </FormControl>
                        <FormControl>
                            <TextField
                                error={emailError}
                                helperText={emailErrorMessage}
                                required
                                fullWidth
                                id="email"
                                name="email"
                                label="Correo electrónico"
                                variant="outlined"
                                color={emailError ? 'error' : 'primary'}

                                value={email}
                                onChange={handleInputChange}
                            />
                        </FormControl>
                        <FormControl>
                            <TextField
                                error={passwordError}
                                helperText={passwordErrorMessage}
                                required
                                fullWidth
                                id="password"
                                name="password"
                                label="Contraseña"
                                variant="outlined"
                                type={showPassword ? 'text' : 'password'}

                                color={passwordError ? 'error' : 'primary'}
                                slotProps={{
                                    input: {
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton
                                                    aria-label="toggle password visibility"
                                                    onClick={handleClickShowPassword}
                                                    onMouseDown={handleMouseDownPassword}
                                                    onMouseUp={handleMouseUpPassword}
                                                    edge="end"
                                                >
                                                    {showPassword ? <VisibilityOff /> : <Visibility />}
                                                </IconButton>
                                            </InputAdornment>
                                        ),
                                    },
                                }}

                                value={password}
                                onChange={handleInputChange}
                            />
                        </FormControl>
                        <FormControl>
                            <Autocomplete
                                options={roleOptions}
                                renderInput={(params) => <TextField
                                    error={roleError}
                                    helperText={roleErrorMessage}
                                    required
                                    {...params}
                                    id="username"
                                    name="username"
                                    label="Rol"
                                    color={roleError ? 'error' : 'primary'} />}
                                fullWidth

                                value={role}
                                onChange={handleImputChangeRole}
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
                            disabled={!enableU || !enableE || !enableP || !enableR} // Botón deshabilitado si el formulario no es válido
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