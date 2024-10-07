// components/UserManagementPage.js
import React, { useState, useEffect } from 'react';

import ProcessService from '../service/ProcessService';
import Grid from '@mui/material/Grid2';

//Imports for the search bar
import { styled, alpha } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';

import { useNavigate } from 'react-router-dom';


import { Box, Button, Typography, Paper } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';

// DataGrid columns and rows
import { IconButton } from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteForeverOutlinedIcon from '@mui/icons-material/DeleteForeverOutlined';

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

function ProcessManagementPage() {
  const [process, setProcess] = useState([]); // Lista completa de procesos
  const [filteredProcesses, setFilteredProcesses] = useState([]);  // Lista auxiliar filtrada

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
  }, []);

  const fetchProcess = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await ProcessService.getAllProcesses(token);

      const processesWithSerializedInfo = response.processList.map((process) => {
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
      });

      setProcess(processesWithSerializedInfo);
      setFilteredProcesses(processesWithSerializedInfo);

    } catch (error) {
      console.error('Error fetching Process:', error);
    }
  };


  const deleteProcess = async (processId) => {
    try {
      const confirmDelete = window.confirm('¿Seguro que quieres borrar el proceso?');
      const token = localStorage.getItem('token');
      if (confirmDelete) {
        await ProcessService.deleteProcess(processId, token);

        const updatedProcesses = process.filter(process => process.id !== processId);
        const updatedFilteredProcesses = filteredProcesses.filter(process => process.id !== processId);
        setProcess(updatedProcesses);
        setFilteredProcesses(updatedFilteredProcesses);

      }
    } catch (error) {
      console.error('Error deleting process:', error);
    }
  };

  const navigateUpdate = (processId) => {
    navigate(`/update-process/${processId}`)
  };

  const navigateAddProcess = () => {
    navigate("/addProcess")
  };


  const columns = [
    { field: 'type', headerName: 'Tipo', sortable: false },
    { field: 'coding', headerName: 'Codificación', sortable: false, width: 130 },
    { field: 'process_name', headerName: 'Nombre', sortable: false },
    { field: 'responsible_unit', headerName: 'Unidad Responsable', sortable: false, width: 180 },
    { field: 'version', headerName: 'Versión', sortable: false },
    { field: 'approval_date', headerName: 'Fecha de aprobación', sortable: false },
    {
      field: 'n_documents',
      headerName: (
        <div style={{ whiteSpace: 'pre-line' }}>
          Documentos{'\n'}de referencia
        </div>
      ),
      sortable: false
    },
    { field: 'n_evidences', headerName: 'Evidencias', sortable: false },
    { field: 'n_indicators', headerName: 'Indicadores', sortable: false },
    { field: 'process_father', headerName: 'Proceso padre', sortable: false },
    {
      field: 'actions',
      headerName: 'Acciones',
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
            onClick={() => deleteProcess(params.row.id)}
            style={{ backgroundColor: '#d32f2f', color: 'white', borderRadius: '50%' }}
          >
            <DeleteForeverOutlinedIcon />
          </IconButton>
        </>
      )
    }
  ];

  const rows = filteredProcesses.map((process) => ({
    id: process.id,
    type: process.type,
    coding: process.coding,
    process_name: process.process_name,
    responsible_unit: process.responsible_unit.unit_name,
    version: process.version,
    approval_date: process.approval_date,
    n_documents: 0,
    n_evidences: 0,
    n_indicators: 0,
    process_father: process.process_father ? process.process_father.process_name : '',
  }));

  const paginationModel = { page: 0, pageSize: 5 };

  // End of DataGrid columns and rows

  return (

    <Grid container spacing={2} size={8}>
      <Grid size={80}>
        <Box display="flex" justifyContent="center">
          <Typography variant="h4" gutterBottom>Gestión de procesos</Typography>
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
            value={name}
            onChange={handleInputChange}
            fullWidth
          />
        </Search>
      </Grid>

      {Array.isArray(filteredProcesses) && filteredProcesses.length > 0 ? (
        <Paper sx={{ height: 400, width: '100%' }}>
          <DataGrid
            rows={rows}
            columns={columns}
            initialState={{ pagination: { paginationModel } }}
            pageSizeOptions={[5, 10]}
            sx={{ border: 0 }}
          />
        </Paper>
      ) : (
        <Typography variant="body1" gutterBottom>
          Usuarios/as no encontrados/as
        </Typography>
      )}

      <Grid size={80}>
        <Button
          variant="contained"
          onClick={navigateAddProcess}
          fullWidth
        >
          <Typography variant="button">Añadir Proceso/Subproceso</Typography>
        </Button>
      </Grid>
    </Grid>
  );
}

export default ProcessManagementPage;
