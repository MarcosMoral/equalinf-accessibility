// components/UserManagementPage.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UserService from '../service/UserService';

// imports for the search bar
import { styled, alpha } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';

// imports for the icons
import DeleteForeverOutlinedIcon from '@mui/icons-material/DeleteForeverOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';

// imports for the table
import { Stack, Box, Button, Typography, Paper } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { DataGrid } from '@mui/x-data-grid';
import { esES } from '@mui/x-data-grid/locales';

import { useDatabase } from '../../context/DatabaseContext';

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
  const { databaseName } = useDatabase();
  const [dbstate, setDbstate] = useState(''); // Estado de la base de datos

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
      const token = localStorage.getItem('token');
      setDbstate(localStorage.getItem('state'));
      
      const response = await UserService.getAllUsers(databaseName, token);

      // Mapear la lista de usuarios para añadir el campo 'serializedInfo'
      const usersWithSerializedInfo = response.userList.map((user) => {
        let serializedInfo = user.username || '';
        serializedInfo += user.email;
        serializedInfo += user.role;

        // Obtener las unidades del usuario
        const userUnits = response.listUserUnits[user.id] || []; // Obtenemos la lista de unidades

        if (userUnits.length > 0) {
          // Mapea los nombres de las unidades a una cadena de texto
          const unitNames = userUnits.map(unit => unit.unit_name).join(', ');
          serializedInfo += unitNames;
        }

        // Retornar el objeto usuario con el campo 'serializedInfo' y 'units'
        return {
          ...user, // Mantener los otros campos de user
          serializedInfo, // Añadir el nuevo campo 'serializedInfo'
          units: userUnits // Añadir las unidades del usuario
        };
      });

      // Almacenar los datos actualizados en el estado
      setUsers(usersWithSerializedInfo);
      setFilteredUsers(usersWithSerializedInfo);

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
        await UserService.deleteUser(databaseName, userId, token);

        const updatedUsers = users.filter(user => user.id !== userId);
        const updatedFilteredUsers = filteredUsers.filter(user => user.id !== userId);
        setUsers(updatedUsers);
        setFilteredUsers(updatedFilteredUsers);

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

  const columns = [
    { field: 'name', headerName: 'Usuario/a', sortable: false, flex: 1, minWidth: 160 },
    { field: 'email', headerName: 'Correo', sortable: false, flex: 1, minWidth: 230 },
    { field: 'role', headerName: 'Rol', sortable: false, flex: 1, minWidth: 160 },
    { field: 'units', headerName: 'Unidades', sortable: false, flex: 1, minWidth: 330 },
    {
      field: 'actions',
      headerName: 'Acciones',
      sortable: false,
      flex: 1, minWidth: 310,
      renderCell: (params) => (
        <Stack direction="row" spacing={2}>
          {dbstate !== 'Cerrado' ? (<Button
            variant="contained"
            onClick={() => navigateUpdate(params.row.id)}
            startIcon={<EditOutlinedIcon />}
          >
            Actualizar
          </Button>
          ) : null}
          {dbstate === 'Abierto' ? (<Button
            variant="contained"
            color="error"
            onClick={() => deleteUser(params.row.id)}
            startIcon={<DeleteForeverOutlinedIcon />}
          >
            Eliminar
          </Button>
          ) : null}
        </Stack>
      )
    }
  ];

  const rows = filteredUsers.map((user) => {
    return {
      id: user.id,
      name: user.username,
      email: user.email,
      role: user.role,
      units: user.units.length > 0 ? user.units.map(unit => unit.unit_name).join(', ') : '-'
    };
  });

  const paginationModel = { page: 0, pageSize: 25 };

  // End of DataGrid columns and rows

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
        <Paper sx={{ width: '100%' }}>
          <DataGrid
            autoHeight
            localeText={esES.components.MuiDataGrid.defaultProps.localeText}
            rows={rows}
            columns={columns}
            initialState={{ pagination: { paginationModel } }}
            pageSizeOptions={[25, 50, 100]}
          />
        </Paper>
      ) : (
        <Typography variant="body1" gutterBottom>
          Usuarios/as no encontrados/as
        </Typography>
      )}

      {dbstate !== 'Cerrado' ? (
        <Grid size={80}>
          <Button
            variant="contained"
            onClick={navigateRegister}
            fullWidth
          >
            <Typography variant="button">Añadir Usuario/a</Typography>
          </Button>
        </Grid>
      ) : null}
    </Grid>
  );
}

export default UserManagementPage;
