// components/UserManagementPage.js
import React, { useState, useEffect } from 'react';

import UserService from '../service/UserService';

import Grid from '@mui/material/Grid2';

//Imports for the search bar
import { styled, alpha } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';

import { useNavigate } from 'react-router-dom';

//Icons
import DeleteForeverOutlinedIcon from '@mui/icons-material/DeleteForeverOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';

import { List, Stack, Box, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, Paper } from '@mui/material';




const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.black, 0.10),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.black, 0.20),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    width: '100%',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '100%',
    },
  },
}));

function UserManagementPage() {
  const [users, setUsers] = useState([]);
  const [username, setUsername] = useState('')
  const [unitsByUser, setUnitsByUser] = useState({});
  const navigate = useNavigate();

  const handleInputChange = async (e) => {
    const username = e.target.value;
    setUsername(username)
    if (username) {
      try {
        const token = localStorage.getItem('token'); // Retrieve the token from localStorage
        const response = await UserService.getUserByUsername(username, token);
        setUsers(response.userList)
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    }
    if (username.length === 0) {
      fetchUsers();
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

  useEffect(() => {
    fetchUsers();
  }, []); // Solo se ejecuta una vez al montar el componente

  useEffect(() => {
    const findUnits = async (userId) => {
      try {
        const token = localStorage.getItem('token'); // Retrieve the token from localStorage
        const response = await UserService.getUnitsByUserId(userId, token);

        // La respuesta es una lista de arrays [unit_id, unit_name]
        const formattedUnits = response.unitsByUserIdById.map(unit => ({
          unit_id: unit[0],
          unit_name: unit[1],
        }));

        setUnitsByUser(prevUnits => ({
          ...prevUnits,
          [userId]: formattedUnits
        }));
      } catch (error) {
        console.error('Error fetching Unit:', error);
      }
    };

    if (Array.isArray(users) && users.length > 0) { // Solo buscar unidades si users no está vacío
      Promise.all(users.map((user) => findUnits(user.id)));
    }
  }, [users]); // Ejecutar este useEffect cuando `users` cambie


  const deleteUser = async (userId) => {
    try {
      // Prompt for confirmation before deleting the user
      const confirmDelete = window.confirm('¿Seguro que quieres borrar este usuario?');

      const token = localStorage.getItem('token'); // Retrieve the token from localStorage
      if (confirmDelete) {
        await UserService.deleteUser(userId, token);
        // After deleting the user, fetch the updated list of users
        fetchUsers();
      }
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  const navigateUpdate = (userId) => {
    navigate(`/update-user/${userId}`)
  };

  const navigateRegister = () => {
    navigate("/register")
  };

  return (

    <Grid container spacing={2} size={12}>

      <Grid size={80}>
        <Box display="flex" justifyContent="center">
          <Typography variant="h4" gutterBottom>Gestión de usuarios/as</Typography>
        </Box>
      </Grid>

      <Grid size={80}>
        <Search>
          <SearchIconWrapper>
            <SearchIcon />
          </SearchIconWrapper>
          <StyledInputBase
            placeholder="Buscar…"
            inputProps={{ 'aria-label': 'buscar' }}
            value={username}
            onChange={handleInputChange}
            fullWidth
          />
        </Search>
      </Grid>

      {Array.isArray(users) && users.length > 0 ? (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>
                  <Typography variant="body1" fontWeight="bold">ID</Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body1" fontWeight="bold">Usuario/a</Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body1" fontWeight="bold">Correo</Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body1" fontWeight="bold">Rol</Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body1" fontWeight="bold">Unidades</Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body1" fontWeight="bold"></Typography>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <Typography variant="body2">{user.id}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{user.username}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{user.email}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{user.role}</Typography>
                  </TableCell>
                  <TableCell>
                    {unitsByUser[user.id] ? (
                      <>
                        {unitsByUser[user.id].map((unit) => (
                          <List>
                            <Typography key={unit.unit_id} variant="body2">{unit.unit_name}</Typography>
                          </List>
                        ))}
                      </>
                    ) : (
                      <Typography variant="body2">No tiene unidades asignadas</Typography>
                    )}
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={2} justifyContent="right">
                      <Button
                        variant="contained"
                        onClick={() => navigateUpdate(user.id)}
                        startIcon={<EditOutlinedIcon />}
                      >
                        Actualizar
                      </Button>
                      <Button
                        variant="contained"
                        color="error"
                        onClick={() => deleteUser(user.id)}
                        startIcon={<DeleteForeverOutlinedIcon />}
                      >
                        Eliminar
                      </Button>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        <Typography variant="body1" gutterBottom>
          Usuarios/as no encontrados/as
        </Typography>
      )}

      <Grid size={80}>
        <Button
          variant="contained"
          onClick={navigateRegister}
          fullWidth
        >
          <Typography variant="button">Añadir Usuario/a</Typography>
        </Button>
      </Grid>
    </Grid>
  );
}

export default UserManagementPage;
