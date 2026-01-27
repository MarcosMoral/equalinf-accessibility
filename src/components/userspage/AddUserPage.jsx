// src/components/userspage/AddUserPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UserService from '../service/UserService';

import { TextField, Autocomplete, Box, Typography, Button, CssBaseline, Stack, FormControl } from '@mui/material';
import MuiCard from '@mui/material/Card';
import { styled } from '@mui/material/styles';

// imports for the password field
import { InputAdornment, IconButton } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useDatabase } from '../../context/DatabaseContext';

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

const initialData = {
    username: '',
    email: '',
    password: '',
    role: ''
}

function AddUserPage() {
    const navigate = useNavigate();
    const { databaseName } = useDatabase();

    const roleOptions = ['Usuario', 'Administrador'];
    const [userData, setUserData] = useState(initialData);
    const { username, email, password, role } = userData;

    const [errorMessage, setErrorMessage] = useState('');
    const [enableU, setEnableU] = useState(false);
    const [enableE, setEnableE] = useState(false);
    const [enableP, setEnableP] = useState(false);
    const [enableR, setEnableR] = useState(false);

    const [fieldUpdated, setFieldUpdated] = useState({
        username: false,
        email: false,
        password: false,
        role: false,
    });
    
    const handleInputChange = (e) => {
        const { id, value } = e.target;
        if (value !== userData[id]) {
            setFieldUpdated((prevState) => ({ ...prevState, [id]: true, }));
            setUserData((prevUserData) => ({ ...prevUserData, [id]: value }));
        }
    };
    const handleImputChangeRole = (_event, newValue) => {
        if (newValue !== userData.role) {
            setFieldUpdated((prevState) => ({ ...prevState, role: true, }));
            setUserData((prevUserData) => ({ ...prevUserData, role: newValue || '' }));
        }
    };

    // Función para validar el formulario dinámicamente
    useEffect(() => {
        if (fieldUpdated.username)
            validateFormUser();
    }, [username, fieldUpdated.username]);
    useEffect(() => {
        if (fieldUpdated.email)
            validateFormEmail();
    }, [email, fieldUpdated.email]);
    useEffect(() => {
        if (fieldUpdated.password)
            validateFormPassword();
    }, [password, fieldUpdated.password]);
    useEffect(() => {
        if (fieldUpdated.role)
            validateFormRole();
    }, [role, fieldUpdated.role]);

    const validateFormUser = () => {
        let errorText = '';
        if (!username.trim()) {
            errorText += 'Es obligatorio indicar un nombre.';
        }
        setUserErrorMessage(errorText)
        setEnableU(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormEmail = () => {
        let errorText = '';
        if (!email.trim()) {
            errorText += 'Es obligatorio indicar un correo electrónico.';
        } else if (!email.endsWith('@upm.es') && !email.endsWith('@alumnos.upm.es')) {
            errorText += 'El correo electrónico no es válido, debe contener @upm.es o @alumnos.upm.es.';
        }
        setEmailErrorMessage(errorText)
        setEnableE(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormPassword = () => {
        let errorText = '';
        if (!password.trim()) {
            errorText += 'Es obligatorio indicar una contraseña.';
        }
        setPasswordErrorMessage(errorText)
        setEnableP(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormRole = () => {
        let errorText = '';
        if (!role.trim()) {
            errorText += 'Es obligatorio seleccionar un rol.';
        }
        setRoleErrorMessage(errorText)
        setEnableR(!errorText); // Habilita el botón si no hay mensajes de error
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Call the register method from UserService
            const token = localStorage.getItem('token');
            
            const res = await UserService.register(databaseName, userData, token);
            if (res.error) {
                setErrorMessage(res.error);
            } else {
                // Limpiar errores previos si todo va bien
                setErrorMessage('');
                // Clear the form fields after successful registration
                setUserData(initialData);
                navigate('/admin/user-management');
            }
        } catch (error) {
            setErrorMessage('Error al registrar el usuario');
            console.error(error);
        }
    };

    const [userErrorMessage, setUserErrorMessage] = React.useState('');
    const [emailErrorMessage, setEmailErrorMessage] = React.useState('');
    const [passwordErrorMessage, setPasswordErrorMessage] = React.useState('');
    const [roleErrorMessage, setRoleErrorMessage] = React.useState('');

    const [showPassword, setShowPassword] = React.useState(false);

    const handleClickShowPassword = () => setShowPassword((show) => !show);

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
                        Registro de Usuario/a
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
                                error={userErrorMessage}
                                helperText={userErrorMessage}
                                required
                                fullWidth
                                id="username"
                                name="username"
                                label="Nombre de Usuario/a"
                                variant="outlined"
                                color={userErrorMessage ? 'error' : 'primary'}

                                value={username}
                                onChange={handleInputChange}
                            />
                        </FormControl>
                        <FormControl>
                            <TextField
                                error={emailErrorMessage}
                                helperText={emailErrorMessage}
                                required
                                fullWidth
                                id="email"
                                name="email"
                                label="Correo electrónico"
                                variant="outlined"
                                color={emailErrorMessage ? 'error' : 'primary'}

                                value={email}
                                onChange={handleInputChange}
                            />
                        </FormControl>
                        <FormControl>
                            <TextField
                                error={passwordErrorMessage}
                                helperText={passwordErrorMessage}
                                required
                                fullWidth
                                id="password"
                                name="password"
                                label="Contraseña"
                                variant="outlined"
                                type={showPassword ? 'text' : 'password'}

                                color={passwordErrorMessage ? 'error' : 'primary'}
                                slotProps={{
                                    input: {
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton
                                                    aria-label="toggle password visibility"
                                                    onClick={handleClickShowPassword}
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
                                    error={roleErrorMessage}
                                    helperText={roleErrorMessage}
                                    required
                                    {...params}
                                    id="role"
                                    name="role"
                                    label="Rol"
                                    color={roleErrorMessage ? 'error' : 'primary'} />}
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
                            Añadir Usuario/a
                        </Button>
                    </Box>
                </Card>
            </SignInContainer>
        </div>
    );
}

export default AddUserPage;