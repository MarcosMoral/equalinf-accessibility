// components/UserManagementPage.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ProcessService from '../service/ProcessService';

//Imports for the search bar
import { styled, alpha } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';

// imports for styled components
import { Box, Typography, Paper } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { esES } from '@mui/x-data-grid/locales';
import Grid from '@mui/material/Grid2';

import Visibility from '@mui/icons-material/Visibility';
import Tooltip from '@mui/material/Tooltip';

//Imports for popup
import IconButton from '@mui/material/IconButton';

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


function ProcessInstancePageAdmin() {
  const [thisProcess, setThisProcess] = useState();
  const [process, setProcess] = useState([]); // Lista completa de procesos
  const [filteredProcesses, setFilteredProcesses] = useState([]);  // Lista auxiliar filtrada

  const [dbstate, setDbstate] = useState(''); // Estado de la base de datos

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

      setFilteredProcesses(filtered);
    } else {
      // Si el campo de búsqueda está vacío, restaurar la lista completa
      setFilteredProcesses(process);
    }

  };

  useEffect(() => {
    fetchProcess();
    //fetchThisProcess();
  }, []);

  const fetchProcess = async () => {
    try {
      setDbstate(localStorage.getItem('state'));
      const token = localStorage.getItem('token');
      const response = await ProcessService.getAllProcesses(token);

      const processesWithSerializedInfo = response.processList ? response.processList.map((process) => {
        let serializedInfo = '';
        serializedInfo += process.type || '';
        serializedInfo += process.coding || '';
        serializedInfo += process.process_name || '';
        serializedInfo += process.responsible_unit.unit_name || '';
        serializedInfo += process.version.toString() || '';
        serializedInfo += process.approval_date.toString() || '';
        if (process.process_father) {
          serializedInfo += process.process_father.process_name;
        }
        return {
          ...process,
          serializedInfo,
        };
      }) : [];

      setProcess(processesWithSerializedInfo);
      setFilteredProcesses(processesWithSerializedInfo);

    } catch (error) {
      console.error('Error fetching Process:', error);
    }
  };

  /*const fetchThisProcess = async () => {
    try {
      setDbstate(localStorage.getItem('state'));
      const token = localStorage.getItem('token');
      const response = await ProcessService.getProcessById(processId, token);
      console.log('response', response.process);
      setThisProcess(response.process);
    } catch (error) {
      console.error('Error fetching Process:', error);
    }
  };*/

  const navigateElem = (processId) => {
    sessionStorage.setItem('processData', JSON.stringify(filteredProcesses.find((process) => process.id === processId)));
    localStorage.removeItem('docModelPag');
    localStorage.removeItem('eviModelPag');
    localStorage.removeItem('indModelPag');
    navigate(`/elem-instance-admin/${processId}`)
  };


  const columns = [
    { field: 'coding', headerName: 'Codificación', width: 360, headerAlign: 'center' },
    { field: 'process_name', headerName: 'Nombre', sortable: false, width: 360, headerAlign: 'center' },
    { field: 'validation', headerName: 'Validación', sortable: false, width: 240, headerAlign: 'center' },
    {
      field: 'actions',
      headerName: 'Acciones',
      sortable: false,
      width: 130,
      headerAlign: 'center',
      renderCell: (params) => (
        <>
          <Tooltip title="Elementos" arrow>
            <IconButton
              onClick={() => navigateElem(params.row.id)}
              style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
            >
              <Visibility />
            </IconButton>
          </Tooltip>
        </>

      ),
    },
  ];

  const rows = filteredProcesses.map((process) => {
    return {
      id: process.id,
      coding: process.coding,
      process_name: process.process_name,
      validation: process.validation,
    };
  });


  const paginationModel = { page: 0, pageSize: 5 };

  // End of DataGrid columns and rows

  return (

    <Grid container spacing={2} size={8}>
      <Grid size={80}>
        <Box display="flex" justifyContent="center">
          <Typography variant="h4" gutterBottom>
            Instancias de Procesos y Subprocesos del SAIC {localStorage.getItem('databaseName').match(/(\d{4}_\d{4})$/)[0] || ''}
          </Typography>
        </Box>
      </Grid>

      <Grid size={80}>
        <Search>
          <SearchIconWrapper>
            <SearchIcon />
          </SearchIconWrapper>
          <StyledInputBase
            placeholder="Buscar instancia de proceso/subproceso"
            inputProps={{ 'aria-label': 'buscar' }}
            value={name}
            onChange={handleInputChange}
            fullWidth
          />
        </Search>
      </Grid>

      {Array.isArray(filteredProcesses) && filteredProcesses.length > 0 ? (
        <Paper sx={{ width: '100%' }}>
          <DataGrid
            localeText={esES.components.MuiDataGrid.defaultProps.localeText}
            rows={rows}
            columns={columns}
            initialState={{ pagination: { paginationModel } }}
            pageSizeOptions={[5, 10, 20]}
          />
        </Paper>
      ) : (
        <Typography variant="body1" gutterBottom>
          Instancias de procesos o subprocesos no encontrados
        </Typography>
      )}

    </Grid>
  );
}

export default ProcessInstancePageAdmin;