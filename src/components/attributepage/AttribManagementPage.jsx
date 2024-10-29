// components/UserManagementPage.js
import React, { useState, useEffect } from 'react';

import AttributeService from '../service/AttributeService';
import PossibleValueService from '../service/PossibleValueService';
import IndicatorService from '../service/IndicatorService';
import IndicatorGroupService from '../service/IndicatorGroupService';
import Grid from '@mui/material/Grid2';

//Imports for the search bar
import { styled, alpha } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';

import { useNavigate } from 'react-router-dom';


import { Box, Button, Typography, Paper } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';

import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteForeverOutlinedIcon from '@mui/icons-material/DeleteForeverOutlined';

//Imports for popup
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import DocumentService from '../service/DocumentService';
import { set } from 'react-hook-form';

// Styled components for the search bar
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
// End of styled components for the search bar

function AttribManagementPage() {
  const [attribute, setAttribute] = useState([]); // Lista completa de atributos
  const [filteredAttributes, setFilteredAttributes] = useState([]);  // Lista auxiliar filtrada
  const [name, setName] = useState('')  // Valor del input de búsqueda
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
      // Filtrar los procesos utilizando el campo serializedInfo, normalizando ambos lados
      const filtered = process.filter((processObj) =>
        normalizeString(processObj.serializedInfo).includes(normalizedName)  // Filtra por serializedInfo normalizado
      );

      setFilteredAttributes(filtered);
    } else {
      // Si el campo de búsqueda está vacío, restaurar la lista completa
      setFilteredAttributes(process);
    }

  };

  const fetchAttributes = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await AttributeService.getAllAttributes(token);

      const attributesWithSerializedInfo = response.attributeList.map((attribute) => {
        let serializedInfo = '';
        serializedInfo += attribute.coding || '';
        serializedInfo += attribute.description || '';
        serializedInfo += attribute.position || '';
        return {
          ...attribute,
          serializedInfo,
          possibleValues: []
        };
      });

      try {
        const responseV = await PossibleValueService.getAllPossibleValues(token);
        const possibleValues = responseV.possibleValueList;

        possibleValues.forEach((possibleValue) => {
          const attribute = attributesWithSerializedInfo.find(attr => attr.id === possibleValue.attribute.id);
          if (attribute) {
            attribute.possibleValues.push(possibleValue);
            attribute.serializedInfo += possibleValue.value || '';
          }
        });

      } catch (error) {
        console.error('Error fetching possible values:', error);
      }

      setAttribute(attributesWithSerializedInfo);
      setFilteredAttributes(attributesWithSerializedInfo);

    } catch (error) {
      console.error('Error fetching attributes:', error);
    }
  };


  useEffect(() => {
    fetchAttributes();
  }, []);

  const deleteAttribute = async (attributeId) => {
    try {
      const confirmDelete = window.confirm('¿Seguro que quieres borrar el atributo?');
      const token = localStorage.getItem('token');
      if (confirmDelete) {
        await AttributeService.deleteAttribute(attributeId, token);

        const updatedAttributes = attribute.filter(attr => attr.id !== attributeId);
        const updatedFilteredAttributes = filteredAttributes.filter(attr => attr.id !== attributeId);
        setAttribute(updatedAttributes);
        setFilteredAttributes(updatedFilteredAttributes);

      }
    } catch (error) {
      console.error('Error deleting attribute:', error);
    }
  };

  const navigateUpdate = (attributeId) => {
    navigate(`/update-attrib/${attributeId}`)
  };

  const navigateAddAttribute = () => {
    navigate("/addAttrib")
  };

  const columns = [
    { field: 'position', headerName: 'Posición', width: 130 },
    { field: 'coding', headerName: 'Codificación', width: 160 },
    { field: 'description', headerName: 'Descripción', width: 300 },
    { field: 'possibleValues', headerName: 'Valores Posibles', width: 490 },
    {
      field: 'actions',
      headerName: 'Acciones',
      width: 104,
      sortable: false,
      renderCell: (params) => (
        <>
          <IconButton
            onClick={() => navigateUpdate(params.row.id)}
            style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
          >
            <EditOutlinedIcon />
          </IconButton>
          <IconButton
            onClick={() => deleteAttribute(params.row.id)}
            style={{ backgroundColor: '#d32f2f', color: 'white', borderRadius: '50%' }}
          >
            <DeleteForeverOutlinedIcon />
          </IconButton>
        </>
      )
    }
  ];

  const rows = filteredAttributes.map((attribute) => {

    return {
      id: attribute.id,
      coding: attribute.coding,
      description: attribute.description,
      position: attribute.position,
      possibleValues: attribute.possibleValues.length > 0
        ? attribute.possibleValues.map((possibleValue) => possibleValue.value).join('; ')
        : '-'
    };
  });


  const paginationModel = { page: 0, pageSize: 5 };


  return (
    <Grid container spacing={2} size={8}>
      <Grid size={80}>
        <Box display="flex" justifyContent="center">
          <Typography variant="h4" gutterBottom>Gestión de Atributos del SAIC</Typography>
        </Box>
      </Grid>

      <Grid size={80}>
        <Search>
          <SearchIconWrapper>
            <SearchIcon />
          </SearchIconWrapper>
          <StyledInputBase
            placeholder="Buscar atributo"
            inputProps={{ 'aria-label': 'buscar' }}
            value={name}
            onChange={handleInputChange}
            fullWidth
          />
        </Search>
      </Grid>

      {Array.isArray(filteredAttributes) && filteredAttributes.length > 0 ? (
        <Paper sx={{ width: '100%' }}>
          <DataGrid
            rows={rows}
            columns={columns}
            initialState={{ pagination: { paginationModel } }}
            pageSizeOptions={[5, 10, 20]}
          />
        </Paper>
      ) : (
        <Typography variant="body1" gutterBottom>
          Atributos no encontrados
        </Typography>
      )}

      <Grid size={80}>
        <Button
          variant="contained"
          onClick={navigateAddAttribute}
          fullWidth
        >
          <Typography variant="button">Añadir Atributo</Typography>
        </Button>
      </Grid>
    </Grid>
  );
}
export default AttribManagementPage;