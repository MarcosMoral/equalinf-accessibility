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
  const [users, setUsers] = useState([]); // Lista completa de usuarios
  const [filteredUsers, setFilteredUsers] = useState([]);  // Lista auxiliar filtrada
  const [username, setUsername] = useState('') // Valor del input de búsqueda


  const navigate = useNavigate();

  // Función para normalizar cadenas (eliminar acentos, convertir a minúsculas, etc.)
  const normalizeString = (str) => {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  };

  const handleInputChange = async (e) => {
    const username = e.target.value;
    setUsername(username)

    if (username) {
      const normalizedUsername = normalizeString(username);  // Normalizar el valor del input
      // Filtrar los usuarios utilizando el campo serializedInfo, normalizando ambos lados
      const filtered = users.filter((userObj) =>
        normalizeString(userObj.serializedInfo).includes(normalizedUsername)  // Filtra por serializedInfo normalizado
      );
      // Guardar los resultados filtrados en la lista auxiliar
      setFilteredUsers(filtered);
    } else {
      // Si el campo de búsqueda está vacío, restaurar la lista completa
      setFilteredUsers(users);
    }

  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token'); // Retrieve the token from localStorage
      const response = await UserService.getAllUsers(token);

      // Mapear la lista de usuarios para añadir el campo 'serializedInfo'
      const usersWithSerializedInfo = response.userList.map((user) => {
        let serializedInfo = user.username || '';
        serializedInfo += user.email;
        serializedInfo += user.role;

        const userUnitsDTO = response.userUnits.filter(userUnits => userUnits.userId === user.id);

        const units = userUnitsDTO.flatMap(userUnits => userUnits.units); // Flatten the array

        if (userUnitsDTO && userUnitsDTO.length > 0) {
          // Obtener las unidades que pertenecen al usuario


          const unitNames = units.map(unit => unit.unit_name).join('');
          serializedInfo += unitNames;
        }
        // Retornar el objeto unit con el nuevo campo 'serializedInfo'
        return {
          ...user, // Mantener los otros campos de user
          serializedInfo, // Añadir el nuevo campo
          units
        };
      });


      setUsers(usersWithSerializedInfo); // Almacena los datos actualizados
      setFilteredUsers(usersWithSerializedInfo); // Almacena los datos actualizados

    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };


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

      {Array.isArray(filteredUsers) && filteredUsers.length > 0 ? (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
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
              {filteredUsers.map((user) => (
                <TableRow key={user.id}>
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
                    {user.units ? (
                      <>
                        {user.units.map((unit) => (
                          <List>
                            <Typography key={unit.id} variant="body2">{unit.unit_name}</Typography>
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
