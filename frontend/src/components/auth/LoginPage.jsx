// src/components/auth/LoginPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import UserService from "../service/UserService";


// imports for styled components
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import FormControl from '@mui/material/FormControl';
import { Typography } from "@mui/material";
import CssBaseline from '@mui/material/CssBaseline';
import FormLabel from '@mui/material/FormLabel';


// imports for password visibility
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import Card from '../common/ResponsiveCard';
import FormContainer from '../common/FormContainer';

function LoginPage() {
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const [userError, setUserError] = React.useState(false);
    const [userErrorMessage, setUserErrorMessage] = React.useState('');
    const [passwordError, setPasswordError] = React.useState(false);
    const [passwordErrorMessage, setPasswordErrorMessage] = React.useState('');


    async function handleSubmitFunc(e) {
        e.preventDefault();
        const data = new FormData(e.currentTarget);

        try {
            const userData = await UserService.login(data.get('username'), data.get('password'))
            if (userData.token) {
                localStorage.setItem('token', userData.token)
                localStorage.setItem('role', userData.role)
                UserService.isAdmin() ? navigate('/principalPage') : navigate('/principalPageUser');
                window.location.reload()
            } else {
                setError(userData.error)
            }

        } catch (error) {
            console.error("Fallo Catch")
            setError(error.message)
            setTimeout(() => {
                setError('');
            }, 5000);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateInputs()) {
            return;
        }
        handleSubmitFunc(e);
    }

    const validateInputs = () => {
        const username = document.getElementById('username');
        const password = document.getElementById('password');

        let isValid = true;
        let firstInvalid = null;

        if (!username.value) {
            setUserError(true);
            setUserErrorMessage('Por favor introduzca un nombre de usuario.');
            isValid = false;
            if (!firstInvalid) firstInvalid = username;
        } else {
            setUserError(false);
            setUserErrorMessage('');
        }

        if (!password.value) {
            setPasswordError(true);
            setPasswordErrorMessage('Por favor introduzca una contraseña.');
            isValid = false;
            if (!firstInvalid) firstInvalid = password;
        } else {
            setPasswordError(false);
            setPasswordErrorMessage('');
        }

        if (firstInvalid) {
            firstInvalid.focus();
        }

        return isValid;
    };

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
            <FormContainer direction="column" justifyContent="space-between">
                <Card variant="outlined" maxWidthConfig="640px">
                    <Typography
                        component="h1"
                        variant="h4"
                        textAlign="center"
                        sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
                    >
                        Iniciar Sesión
                    </Typography>
                    <Box
                        component="form"
                        onSubmit={handleSubmit}
                        noValidate
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            width: '100%',
                            gap: 2,
                        }}
                    >
                        <FormControl>
                            <FormLabel htmlFor="username" required>Usuario/a</FormLabel>
                            <TextField
                                error={userError}
                                helperText={userErrorMessage}
                                id="username"
                                name="username"
                                placeholder="Nombre sin @upm.es / @alumnos.upm.es"
                                autoComplete="username"
                                autoFocus
                                required
                                fullWidth
                                variant="outlined"
                                color={userError ? 'error' : 'primary'}
                                slotProps={{
                                    formHelperText: {
                                        'aria-live': 'assertive',
                                        role: 'alert'
                                    }
                                }}
                            />
                        </FormControl>
                        <FormControl>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                <FormLabel htmlFor="password" required>Contraseña</FormLabel>
                            </Box>
                            <TextField
                                error={passwordError}
                                helperText={passwordErrorMessage}
                                name="password"
                                placeholder="•••••••••"
                                type={showPassword ? 'text' : 'password'}
                                id="password"
                                autoComplete="current-password"
                                required
                                fullWidth
                                variant="outlined"
                                color={passwordError ? 'error' : 'primary'}
                                slotProps={{
                                    input: {
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton
                                                    aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                                                    aria-pressed={showPassword}
                                                    onClick={handleClickShowPassword}
                                                    onMouseDown={handleMouseDownPassword}
                                                    onMouseUp={handleMouseUpPassword}
                                                    edge="end"
                                                    color="primary"
                                                    sx={{ marginRight: '4px' }}
                                                >
                                                    {showPassword ? <VisibilityOff /> : <Visibility />}
                                                </IconButton>
                                            </InputAdornment>
                                        ),
                                    },
                                    formHelperText: {
                                        'aria-live': 'assertive',
                                        role: 'alert'
                                    }
                                }}
                            />
                        </FormControl>
                        <FormControl aria-live="assertive">
                            {error && (
                                <Typography color="error" role="alert">
                                    {error}
                                </Typography>
                            )}
                        </FormControl>
                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                        >
                            Iniciar Sesión
                        </Button>
                    </Box>
                </Card>
            </FormContainer>
        </div>
    )

}

export default LoginPage;