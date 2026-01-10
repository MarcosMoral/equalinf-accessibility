// src/components/UserManagementPage.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UnitService from '../service/UnitService';

// imports for the search bar
import { styled, alpha } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';

// imports for the table
import { Stack, Box, Button, Typography, Paper } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { DataGrid } from '@mui/x-data-grid';
import { esES } from '@mui/x-data-grid/locales';

// imports for popup
import { Dialog, DialogTitle, DialogContent, DialogActions, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

// import for icons
import DeleteForeverOutlinedIcon from '@mui/icons-material/DeleteForeverOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';

import { useDatabase } from '../../context/DatabaseContext';

// Search bar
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

// Popup
const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2),
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1),
  },
}));

function UnitManagementPage() {
  
  const { databaseName } = useDatabase();

  const [unit, setUnit] = useState([]); // Lista completa de unidades
  const [filteredUnits, setFilteredUnits] = useState([]);  // Lista auxiliar filtrada
  const [name, setName] = useState('')  // Valor del input de búsqueda

  const [dbstate, setDbstate] = useState(''); // Estado de la base de datos

  const [open, setOpen] = useState(false);
  const [user, setUser] = useState();

  const navigate = useNavigate();

  // Función para normalizar cadenas (eliminar acentos, convertir a minúsculas, etc.)
  const normalizeString = (str) => {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  };

  const handleInputChange = async (e) => {
    const name = e.target.value;
    setName(name)

    if (name) {
      const normalizedName = normalizeString(name);  // Normalizar el valor del input
      // Filtrar las unidades utilizando el campo serializedInfo, normalizando ambos lados
      const filtered = unit.filter((unitObj) =>
        normalizeString(unitObj.serializedInfo).includes(normalizedName)  // Filtra por serializedInfo normalizado
      );

      // Guardar los resultados filtrados en la lista auxiliar
      setFilteredUnits(filtered);
    } else {
      // Si el campo de búsqueda está vacío, restaurar la lista completa
      setFilteredUnits(unit);
    }

  };

  useEffect(() => {
    // Fetch Unit data when the component mounts
    fetchUnit();
  }, []);

  const fetchUnit = async () => {
    try {
      setDbstate(localStorage.getItem('state'));
      const token = localStorage.getItem('token'); // Retrieve the token from localStorage
      
      const response = await UnitService.getAllUnits(databaseName, token);

      // Mapear la lista de unidades para añadir el campo 'serializedInfo'
      const unitsWithSerializedInfo = response.unitList.map((unit) => {
        let serializedInfo = unit.unit_name || '';

        serializedInfo += unit.responsible.username;

        // Añadir los usernames de authorizedUsers si existen (sin comas ni espacios)
        if (unit.authorizedUsers && unit.authorizedUsers.length > 0) {
          const usernames = unit.authorizedUsers.map(user => user.username).join(''); // Sin separadores
          serializedInfo += usernames;
        }

        // Retornar el objeto unit con el nuevo campo 'serializedInfo'
        return {
          ...unit, // Mantener los otros campos de unit
          serializedInfo // Añadir el nuevo campo
        };
      });
      setUnit(unitsWithSerializedInfo); // Almacena los datos actualizados
      setFilteredUnits(unitsWithSerializedInfo); // Almacena los datos actualizados
    } catch (error) {
      console.error('Error fetching Unit:', error);
    }
  };


  const deleteUnit = async (unitId) => {
    try {
      // Prompt for confirmation before deleting the unit
      const confirmDelete = window.confirm('¿Seguro que quieres borrar la unidad?');

      const token = localStorage.getItem('token'); // Retrieve the token from localStorage
      
      if (confirmDelete) {
        await UnitService.deleteUnit(databaseName, unitId, token);

        const updatedUnits = unit.filter(unit => unit.id !== unitId);
        const updatedFilteredUnits = filteredUnits.filter(unit => unit.id !== unitId);
        setUnit(updatedUnits);
        setFilteredUnits(updatedFilteredUnits);

      }
    } catch (error) {
      console.error('Error deleting unit:', error);
    }
  };

  const handleClickOpen = (user) => {
    setUser(user);
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  const navigateUpdate = (unitId) => {
    navigate(`/update-unit/${unitId}`)
  };

  const navigateAddUnit = () => {
    navigate("/addUnit")
  };

  const columns = [
    { field: 'name', headerName: 'Nombre', sortable: false, flex: 1, minWidth: 160 },
    {
      field: 'responsibleName', headerName: 'Responsable', sortable: false, flex: 1, minWidth: 160,
      renderCell: (params) => (
        <span
          onClick={() => handleClickOpen(params.row.responsible)}
          style={{ cursor: 'pointer', color: 'blue' }}
        >
          {params.row.responsible.username}
        </span>
      ),
    },
    {
      field: 'users', headerName: 'Personas autorizadas', sortable: false, flex: 1, minWidth: 560,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          {
            params.row.users.length > 0 ? params.row.users.map((user, index) => (
              <span
                onClick={() => handleClickOpen(user)}
                style={{ cursor: 'pointer', color: 'blue' }}
              >
                {user.username}{index < params.row.users.length - 1 ? ',' : ''}
              </span>
            )) : '-'
          }
        </Stack>
      ),
    },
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
            onClick={() => deleteUnit(params.row.id)}
            startIcon={<DeleteForeverOutlinedIcon />}
          >
            Eliminar
          </Button>
          ) : null}
        </Stack>
      )
    }
  ];

  const rows = filteredUnits.map((unit) => {
    return {
      id: unit.id,
      name: unit.unit_name,
      responsible: unit.responsible,
      responsibleName: unit.responsible.username,
      users: unit.authorizedUsers ? unit.authorizedUsers : []
    };
  });

  const paginationModel = { page: 0, pageSize: 25 };

  // End of DataGrid columns and rows

  return (

    <Grid container spacing={2} size={12}>

      <React.Fragment>
        <BootstrapDialog
          onClose={handleClose}
          aria-labelledby="customized-dialog-title"
          open={open}
        >
          <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
            INFORMACIÓN
          </DialogTitle>
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={(theme) => ({
              position: 'absolute',
              right: 8,
              top: 8,
              color: theme.palette.grey[500],
            })}
          >
            <CloseIcon />
          </IconButton>
          <DialogContent dividers>
            {user && (
              <div>
                <Typography gutterBottom>
                  Usuario/a: {user.username}
                </Typography>
                <Typography gutterBottom>
                  Correo: {user.email}
                </Typography>
                <Typography gutterBottom>
                  Rol: {user.role}
                </Typography>
              </div>
            )}
          </DialogContent>
          <DialogActions>
            <Button autoFocus onClick={handleClose}>
              CERRAR
            </Button>
          </DialogActions>
        </BootstrapDialog>
      </React.Fragment>

      <Grid size={80}>
        <Box display="flex" justifyContent="center">
          <Typography variant="h4" gutterBottom>Gestión de unidades</Typography>
        </Box>
      </Grid>

      <Grid size={80}>
        <Search>
          <SearchIconWrapper>
            <SearchIcon />
          </SearchIconWrapper>
          <StyledInputBase
            placeholder="Buscar…"
            inputProps={{ 'aria-label': 'Buscar' }}
            value={name}
            onChange={handleInputChange}
            fullWidth
          />
        </Search>
      </Grid>

      {Array.isArray(filteredUnits) && filteredUnits.length > 0 ? (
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
          Unidades no encontradas
        </Typography>
      )}

      {dbstate === 'Abierto' ? (<Grid size={80}>
        <Button
          variant="contained"
          onClick={navigateAddUnit}
          fullWidth
        >
          <Typography variant="button">Añadir Unidad</Typography>
        </Button>
      </Grid>
      ) : null}
    </Grid>
  );
}

export default UnitManagementPage;
