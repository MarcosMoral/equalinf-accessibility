// src/components/userspage/UpdateUser.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import UserService from '../service/UserService';

// imports for styled components
import { TextField, Autocomplete, Box, Typography, Button, CssBaseline, FormControl } from '@mui/material';

import { useDatabase } from '../../context/DatabaseContext';
import Card from '../common/ResponsiveCard';
import FormContainer from '../common/FormContainer';



const initialData = {
  username: '',
  email: '',
  role: ''
}

function UpdateUser() {
  const navigate = useNavigate();
  const { userId } = useParams();
  const { databaseName } = useDatabase();

  const roleOptions = ['Usuario', 'Administrador'];

  const [userData, setUserData] = useState(initialData);

  const [enableR, setEnableR] = useState(false);


  useEffect(() => {
    validateFormRole();
  }, [userData.role]);

  const validateFormRole = () => {
    let errorText = '';
    if (!userData.role.trim()) {
      errorText += 'Es obligatorio seleccionar un rol.';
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
      
      const response = await UserService.getUserById(databaseName, userId, token); // Pass userId to getUserById
      const { username, email, role } = response.user;
      setUserData({ username, email, role });
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };


  const handleRoleChange = (_event, newValue) => {
    setUserData((prevUserData) => ({
      ...prevUserData,
      role: newValue || '' // Update the 'role' field with the selected value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!enableR) return;
    try {
      const confirm = window.confirm('¿Estas seguro de los cambios?');
      if (confirm) {
        const token = localStorage.getItem('token');
        
        await UserService.updateUser(databaseName, userId, userData, token);
        navigate("/admin/user-management");
      }

    } catch (error) {
      console.error('Error updating user profile:', error);
      alert(error)
    }
  };

  const [roleError, setRoleError] = React.useState(false);
  const [roleErrorMessage, setRoleErrorMessage] = React.useState('');

  return (
    <div className="auth-container">
      <CssBaseline enableColorScheme />
      <FormContainer direction="column" justifyContent="space-between">
        <Card variant="outlined">
          <Typography
            component="h1"
            variant="h4"
            textAlign="center"
            sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
          >
            Actualizar Usuario/a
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
                required
                fullWidth
                id="username"
                name="username"
                label="Nombre de Usuario/a"
                variant="outlined"

                value={userData.username}
                disabled
              />
            </FormControl>
            <FormControl>
              <TextField
                required
                fullWidth
                id="email"
                name="email"
                label="Correo electrónico"
                variant="outlined"

                value={userData.email}
                disabled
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
                  id="role"
                  name="role"
                  label="Rol"
                  color={roleError ? 'error' : 'primary'} />}
                fullWidth

                value={userData.role}
                onChange={handleRoleChange}
              />
            </FormControl>
            <Button
              type="submit"
              fullWidth
              variant="contained"
              onClick={handleSubmit}
              disabled={!enableR} // Botón deshabilitado si el formulario no es válido
            >
              Actualizar Usuario
            </Button>
          </Box>
        </Card>
      </FormContainer>
    </div>
  );
}

export default UpdateUser;
