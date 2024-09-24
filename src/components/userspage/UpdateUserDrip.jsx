import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import UserService from '../service/UserService';

import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

import Box from '@mui/material/Box';
import { Typography } from "@mui/material";
import Grid from '@mui/material/Grid2';

import Button from '@mui/material/Button';

import CssBaseline from '@mui/material/CssBaseline';
import Stack from '@mui/material/Stack';
import MuiCard from '@mui/material/Card';
import { styled } from '@mui/material/styles';
import FormControl from '@mui/material/FormControl'
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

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
  role: ''
}

function UpdateUser() {
  const navigate = useNavigate();
  const { userId } = useParams();

  const roleOptions = ['Usuario', 'Administrador'];

  const [userData, setUserData] = useState(initialData);
  const { username, email, role } = userData;

  const [errorMessage, setErrorMessage] = useState('');
  const [enableU, setEnableU] = useState(false);
  const [enableE, setEnableE] = useState(false);
  const [enableR, setEnableR] = useState(false);

  useEffect(() => {
    validateFormUser();
  }, [username]);
  useEffect(() => {
    validateFormEmail();
  }, [email]);
  useEffect(() => {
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
  const validateFormRole = () => {
    let errorText = '';
    if (!role.trim()) {
      errorText += 'Es obligatorio seleccionar un rol. ';
      setRoleError(true)
    } else { setRoleError(false) }
    setRoleErrorMessage(errorText)
    setEnableR(!errorText); // Habilita el botón si no hay mensajes de error
  };

  useEffect(() => {
    fetchUserDataById(userId); // Pass the userId to fetchUserDataById
  }, [userId]); //wheen ever there is a chane in userId, run this

  const fetchUserDataById = async (userId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await UserService.getUserById(userId, token); // Pass userId to getUserById
      const { username, email, role } = response.user;
      setUserData({ username, email, role });
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  const handleInputChangeUsername = (e) => {
    setUserData((prevUserData) => ({
      ...prevUserData,
      username: e.target.value
    }));
  };
  const handleInputChangeEmail = (e) => {
    setUserData((prevUserData) => ({
      ...prevUserData,
      email: e.target.value
    }));
  };

  const handleRoleChange = (_event, newValue) => {
    setUserData((prevUserData) => ({
      ...prevUserData,
      role: newValue || '' // Update the 'role' field with the selected value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!enableU || !enableE || !enableR) return;
    try {
      const confirm = window.confirm('¿Estas seguro de los cambios?');
      if (confirm) {
        const token = localStorage.getItem('token');
        const res = await UserService.updateUser(userId, userData, token);
        console.log(res)
        if (res.message) {
          setErrorMessage(res.message);
        } else {
          setErrorMessage('');
          // Redirect to profile page or display a success message
          navigate("/admin/user-management");
        }
      }

    } catch (error) {
      console.error('Error updating user profile:', error);
      alert(error)
    }
  };

  const [userError, setUserError] = React.useState(false);
  const [userErrorMessage, setUserErrorMessage] = React.useState('');
  const [emailError, setEmailError] = React.useState(false);
  const [emailErrorMessage, setEmailErrorMessage] = React.useState('');
  const [roleError, setRoleError] = React.useState(false);
  const [roleErrorMessage, setRoleErrorMessage] = React.useState('');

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
            Update User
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

                value={userData.username}
                onChange={handleInputChangeUsername}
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

                value={userData.email}
                onChange={handleInputChangeEmail}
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

                value={userData.role}
                onChange={handleRoleChange}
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
              disabled={!enableU || !enableE || !enableR} // Botón deshabilitado si el formulario no es válido
            >
              Update
            </Button>
          </Box>
        </Card>
      </SignInContainer>
    </div>
  );
}

export default UpdateUser;
