import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import UserService from '../service/UserService';

import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

import Box from '@mui/material/Box';
import { Typography } from "@mui/material";
import Grid from '@mui/material/Grid2';

import Button from '@mui/material/Button';

function UpdateUser() {
  const navigate = useNavigate();
  const { userId } = useParams();

  const roleOptions = ['Usuario', 'Administrador', 'Super-Administrador'];

  const [userData, setUserData] = useState({
    username: '',
    email: '',
    role: ''
  });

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
    try {
      const confirm = window.confirm('¿Estas seguro de los cambios?');
      if (confirm) {
        const token = localStorage.getItem('token');
        const res = await UserService.updateUser(userId, userData, token);
        console.log(res)
        // Redirect to profile page or display a success message
        navigate("/admin/user-management")
      }

    } catch (error) {
      console.error('Error updating user profile:', error);
      alert(error)
    }
  };

  return (
    <div className="auth-container">
      <form>
        <Box sx={{ flexGrow: 1 }} display={"flex"} flexDirection={"column"} alignItems="center" justifyContent={"center"} >
          <Typography variant="h2" textAlign="center">Update User</Typography>
          <Grid container spacing={2}>
            <Grid size={80}>
              <TextField
                fullWidth
                id="username"
                label="Usuario"
                variant="outlined"
                value={userData.username}
                onChange={handleInputChangeUsername}
                sx={{
                  '& input': {
                    height: '3.5em', // Ajusta la altura manual, corregir en un futuro
                    boxSizing: 'border-box'
                  }
                }}
              />
            </Grid>
            <Grid size={80}>
              <TextField
                fullWidth
                id="email"
                label="Email"
                variant="outlined"
                value={userData.email}
                onChange={handleInputChangeEmail}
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
                options={roleOptions}
                renderInput={(params) => <TextField {...params} label="Role" />}
                fullWidth
                value={userData.role}
                onChange={handleRoleChange}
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

export default UpdateUser;
