// components/UserManagementPage.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ProcessService from '../service/ProcessService';
import DocumentService from '../service/DocumentService';
import EvidenceService from '../service/EvidenceService';
import IndicatorService from '../service/IndicatorService';
import IndicatorGroupService from '../service/IndicatorGroupService';

//Imports for the search bar
import { styled, alpha } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';

// imports for styled components
import { Box, Button, Typography, Paper } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { esES } from '@mui/x-data-grid/locales';
import Grid from '@mui/material/Grid2';

import Visibility from '@mui/icons-material/Visibility';
import Tooltip from '@mui/material/Tooltip';

//Imports for popup
import IconButton from '@mui/material/IconButton';
import { type } from '@testing-library/user-event/dist/type';

// imports for ToggleButton
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import FormatAlignJustifyIcon from '@mui/icons-material/FormatAlignJustify';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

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


function ElementInstance() {
  const [process, setProcess] = useState([]); // Lista completa de procesos
  const [filteredProcesses, setFilteredProcesses] = useState([]);  // Lista auxiliar filtrada
  const [Documents, setDocuments] = useState([]); // Lista completa de documentos
  const [Evidences, setEvidences] = useState([]); // Lista completa de evidencias
  const [Indicators, setIndicators] = useState([]); // Lista completa de indicadores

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
    fetchDocs();
    fetchEvis();
    fetchInds();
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
  const fetchDocs = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await DocumentService.getAllDocuments(token);
      setDocuments(response.documentList || []);
    } catch (error) {
      console.error('Error fetching document:', error);
    }
  };
  const fetchEvis = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await EvidenceService.getAllEvidences(token);
      setEvidences(response.evidenceList || []);
    } catch (error) {
      console.error('Error fetching evidence:', error);
    }
  };
  const fetchInds = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await IndicatorService.getAllIndicators(token);
      setIndicators(response.indicatorList || []);
    } catch (error) {
      console.error('Error fetching indicators:', error);
    }
  };


  const paginationModel = { page: 0, pageSize: 5 };

  // DataGrid columns and rows                      DOCUMENTOS DE REFERENCIA
  const navigateDoc = (processId) => {
    //navigate(`/elem-instance/${processId}`)
  };
  const columnsDoc = [
    { field: 'coding', headerName: 'Codificación', width: 130 },
    { field: 'type', headerName: 'Tipo', sortable: false },
    { field: 'document_name', headerName: 'Nombre', sortable: false },
    ...(dbstate === 'Abierto'
      ? [{
        field: 'actions',
        headerName: 'Acciones',
        sortable: false,
        renderCell: (params) => (
          <>
            <Tooltip title="Acceder" arrow>
              <IconButton
                onClick={() => navigateDoc(params.row.id)}
                style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
              >
                <Visibility />
              </IconButton>
            </Tooltip>
          </>
        ),
      }]
      : []),
  ];
  const rowsDoc = Documents.map((doc) => {
    return {
      id: doc.id,
      coding: doc.coding,
      type: doc.type,
      document_name: doc.document_name,
    };
  });
  // End of DataGrid columns and rows

  // DataGrid columns and rows                      EVIDENCIAS
  const navigateEvi = (processId) => {
    //navigate(`/elem-instance/${processId}`)
  };
  const columnsEvi = [
    { field: 'coding', headerName: 'Codificación', width: 130 },
    { field: 'type', headerName: 'Tipo', sortable: false },
    { field: 'evidence_name', headerName: 'Nombre', sortable: false },
    ...(dbstate === 'Abierto'
      ? [{
        field: 'actions',
        headerName: 'Acciones',
        sortable: false,
        renderCell: (params) => (
          <>
            <Tooltip title="Acceder" arrow>
              <IconButton
                onClick={() => navigateEvi(params.row.id)}
                style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
              >
                <Visibility />
              </IconButton>
            </Tooltip>
          </>

        ),
      }]
      : []),
  ];
  const rowsEvi = Evidences.map((evi) => {
    return {
      id: evi.id,
      coding: evi.coding,
      type: evi.type,
      evidence_name: evi.evidence_name,
    };
  });
  // End of DataGrid columns and rows

    // DataGrid columns and rows                      EVIDENCIAS
    const navigateInd = (processId) => {
      //navigate(`/elem-instance/${processId}`)
    };
    const columnsInd = [
      { field: 'coding', headerName: 'Codificación', width: 130 },
      { field: 'type', headerName: 'Tipo', sortable: false },
      { field: 'indicator_name', headerName: 'Nombre', sortable: false },
      { field: 'calc_method', headerName: 'Responsable', sortable: false },
      { field: 'period', headerName: 'Validación', sortable: false },
      { field: 'standard', headerName: 'Fecha de validación', sortable: false },
      ...(dbstate === 'Abierto'
        ? [{
          field: 'actions',
          headerName: 'Acciones',
          sortable: false,
          renderCell: (params) => (
            <>
              <Tooltip title="Acceder" arrow>
                <IconButton
                  onClick={() => navigateInd(params.row.id)}
                  style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                >
                  <Visibility />
                </IconButton>
              </Tooltip>
            </>
  
          ),
        }]
        : []),
    ];
    const rowsInd = Indicators.map((ind) => {
      return {
        id: ind.id,
        coding: ind.coding,
        type: ind.type,
        indicator_name: ind.indicator_name,
        calc_method: ind.calc_method,
        period: ind.period,
        standard: ind.standard,
      };
    });
    // End of DataGrid columns and rows

  const [instance, setInstance] = React.useState('doc');

  const handleInstance = (event, newinstance) => {
    setInstance(newinstance);
  };


  return (
    <Grid container spacing={2} size={8}>
      <Grid size={80}>
        <Box display="flex" flexDirection="column" alignItems="center">
          <Typography variant="h4" gutterBottom>
            codigo-del-proceso nombre-del-proceso
          </Typography>
          <ToggleButtonGroup
            color="primary"
            value={instance}
            exclusive
            onChange={handleInstance}
            aria-label="list of instances"
          >
            <ToggleButton value="doc" aria-label="doc instances">
              Documentos de Referencia
            </ToggleButton>
            <ToggleButton value="evi" aria-label="evi instances">
              Evidencias
            </ToggleButton>
            <ToggleButton value="ind" aria-label="ind instances">
              Indicadores
            </ToggleButton>
          </ToggleButtonGroup>
        </Box>
      </Grid>

      <Grid size={80}>
        <Search>
          <SearchIconWrapper>
            <SearchIcon />
          </SearchIconWrapper>
          <StyledInputBase
            placeholder="Buscar proceso/subproceso"
            inputProps={{ 'aria-label': 'buscar' }}
            value={name}
            onChange={handleInputChange}
            fullWidth
          />
        </Search>
      </Grid>

      {instance === 'doc' ? (
        Array.isArray(Documents) && Documents.length > 0 ? (
          <Paper sx={{ width: '100%' }}>
            <DataGrid
              localeText={esES.components.MuiDataGrid.defaultProps.localeText}
              rows={rowsDoc}
              columns={columnsDoc}
              initialState={{ pagination: { paginationModel } }}
              pageSizeOptions={[5, 10, 20]}
            />
          </Paper>
        ) : (
          <Typography variant="body1" gutterBottom>
            Documentos no encontrados
          </Typography>
        )
      ) : null}

      {instance === 'evi' ? (
        Array.isArray(Evidences) && Evidences.length > 0 ? (
          <Paper sx={{ width: '100%' }}>
            <DataGrid
              localeText={esES.components.MuiDataGrid.defaultProps.localeText}
              rows={rowsEvi}
              columns={columnsEvi}
              initialState={{ pagination: { paginationModel } }}
              pageSizeOptions={[5, 10, 20]}
            />
          </Paper>
        ) : (
          <Typography variant="body1" gutterBottom>
            Evidencias no encontradas
          </Typography>
        )
      ) : null}

      {instance === 'ind' ? (
        Array.isArray(Indicators) && Indicators.length > 0 ? (
          <Paper sx={{ width: '100%' }}>
            <DataGrid
              localeText={esES.components.MuiDataGrid.defaultProps.localeText}
              rows={rowsInd}
              columns={columnsInd}
              initialState={{ pagination: { paginationModel } }}
              pageSizeOptions={[5, 10, 20]}
            />
          </Paper>
        ) : (
          <Typography variant="body1" gutterBottom>
            Indicadores no encontrados
          </Typography>
        )
      ) : null}
    </Grid>
  );
}

export default ElementInstance;