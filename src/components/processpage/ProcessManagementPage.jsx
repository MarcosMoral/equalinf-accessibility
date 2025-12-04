// components/UserManagementPage.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ProcessService from '../service/ProcessService';
import EvidenceService from '../service/EvidenceService';
import IndicatorService from '../service/IndicatorService';
import IndicatorGroupService from '../service/IndicatorGroupService';
import DocumentService from '../service/DocumentService';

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

//Imports for popup
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';

import { useDatabase } from '../../context/DatabaseContext';

import { Tooltip } from '@mui/material';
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

// Popup
const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2),
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1),
  },
}));

function ProcessManagementPage() {
  const [process, setProcess] = useState([]); // Lista completa de procesos
  const [filteredProcesses, setFilteredProcesses] = useState([]);  // Lista auxiliar filtrada
  const { databaseName } = useDatabase();

  const [dbstate, setDbstate] = useState(''); // Estado de la base de datos

  const [documents, setDocuments] = useState([]);
  const [evidences, setEvidences] = useState([]);
  const [indicators, setIndicators] = useState([]);
  const [indicatorGroups, setIndicatorGroups] = useState([]);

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
    fetchEvidences();
    fetchIndicators();
    fetchDocuments();
    fetchIndicatorGroups();
  }, []);

  const fetchProcess = async () => {
    try {
      setDbstate(localStorage.getItem('state'));
      const token = localStorage.getItem('token');
      const response = await ProcessService.getAllProcesses(databaseName, token);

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

  const fetchDocuments = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await DocumentService.getAllDocuments(databaseName, token);
      setDocuments(response.documentList);
    } catch (error) {
      console.error('Error fetching document:', error);
    }
  };

  const fetchEvidences = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await EvidenceService.getAllEvidences(databaseName, token);
      setEvidences(response.evidenceList);
    } catch (error) {
      console.error('Error fetching evidence:', error);
    }
  };

  const fetchIndicators = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await IndicatorService.getAllIndicators(databaseName, token);
      setIndicators(response.indicatorList);
    } catch (error) {
      console.error('Error fetching indicators:', error);
    }
  };

  const fetchIndicatorGroups = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await IndicatorGroupService.getAllIndicatorGroups(databaseName, token);
      setIndicatorGroups(response.indicatorGroupList);
    } catch (error) {
      console.error('Error fetching indicator groups:', error);
    }
  };


  const deleteProcess = async (processId) => {
    try {
      const confirmDelete = window.confirm('¿Seguro que quieres borrar el proceso?');
      const token = localStorage.getItem('token');
      if (confirmDelete) {
        await ProcessService.deleteProcess(databaseName, processId, token);

        const updatedProcesses = process.filter(process => process.id !== processId);
        const updatedFilteredProcesses = filteredProcesses.filter(process => process.id !== processId);
        setProcess(updatedProcesses);
        setFilteredProcesses(updatedFilteredProcesses);

      }
    } catch (error) {
      console.error('Error deleting process:', error);
    }
  };

  const navigateInform = (processId) => {
    navigate(`/process-inform/${processId}`)
  };

  const navigateUpdate = (processId) => {
    navigate(`/update-process/${processId}`)
  };

  const navigateAddProcess = () => {
    navigate("/addProcess")
  };


  const columns = [
    { field: 'type', headerName: 'Tipo', flex: 1, minWidth: 100 },
    { field: 'coding', headerName: 'Codificación', flex: 1, minWidth: 130 },
    { field: 'process_name', headerName: 'Nombre', sortable: false, flex: 1, minWidth: 200 },
    {
      field: 'responsible_unit_name',
      headerName: 'Unidad Responsable',
      sortable: false,
      flex: 1,
      minWidth: 180,
      renderCell: (params) => (
        <span
          onClick={() => handleClickOpenUnit(params.row.responsible_unit)}
          style={{ cursor: 'pointer', color: 'blue' }}
        >
          {params.row.responsible_unit.unit_name}
        </span>
      ),
    },
    { field: 'version', headerName: 'Versión', sortable: false, flex: 1, minWidth: 80 },
    {
      field: 'approval_date',
      headerName: (
        <div style={{ whiteSpace: 'pre-line' }}>
          Fecha de{'\n'}aprobación
        </div>
      ),
      sortable: false,
      flex: 1,
      minWidth: 130
    },
    {
      field: 'n_documents',
      headerName: (
        <div style={{ whiteSpace: 'pre-line' }}>
          Documentos{'\n'}de referencia
        </div>
      ),
      sortable: false,
      flex: 1,
      minWidth: 140,

      renderCell: (params) => (
        <span
          onClick={() => handleClickOpenDocument(params.row.documents, params.row.linked_documents, params.row.linked_evidences)}
          style={{ cursor: 'pointer', color: 'blue' }}
        >
          {params.row.n_documents}
        </span>
      ),

    },
    {
      field: 'n_evidences',
      headerName: 'Evidencias',
      sortable: false,
      flex: 1,
      minWidth: 100,
      renderCell: (params) => (
        <span
          onClick={() => handleClickOpenEvidence(params.row.evidences)}
          style={{ cursor: 'pointer', color: 'blue' }}
        >
          {params.row.n_evidences}
        </span>
      ),
    },
    {
      field: 'n_indicators',
      headerName: 'Indicadores',
      sortable: false,
      flex: 1,
      minWidth: 100,
      renderCell: (params) => (
        <span
          onClick={() => handleClickOpenIndicator(params.row.indicators, params.row.indicatorGroups)}
          style={{ cursor: 'pointer', color: 'blue' }}
        >
          {params.row.n_indicators}
        </span>
      ),
    },
    {
      field: 'process_father', headerName: (
        <div style={{ whiteSpace: 'pre-line' }}>
          Proceso{'\n'}padre
        </div>
      ), sortable: false, flex: 1, minWidth: 160
    },
    {
      field: 'actions',
      headerName: 'Acciones',
      sortable: false,
      flex: 1,
      minWidth: 100,
      renderCell: (params) => (
        <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 2, lineHeight: 0, verticalAlign: 'middle' }}>
          <Tooltip
            title={"Acceder"}
            arrow
            slotProps={{
              popper: {
                modifiers: [
                  {
                    name: 'offset',
                    options: {
                      offset: [0, 6],
                    },
                  },
                ],
              },
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                verticalAlign: 'middle',
                lineHeight: 0,
              }}
            >
              <IconButton
                onClick={() => navigateInform(params.row.id)}
                style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
              >
                <Visibility />
              </IconButton>
            </span>
          </Tooltip>
          <Tooltip
            title={"Editar"}
            arrow
            slotProps={{
              popper: {
                modifiers: [
                  {
                    name: 'offset',
                    options: {
                      offset: [0, 6],
                    },
                  },
                ],
              },
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                verticalAlign: 'middle',
                lineHeight: 0,
              }}
            >
              <IconButton
                onClick={() => navigateUpdate(params.row.id)}
                style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
              >
                <EditOutlinedIcon />
              </IconButton>
            </span>
          </Tooltip>
          <Tooltip
            title={"Eliminar"}
            arrow
            slotProps={{
              popper: {
                modifiers: [
                  {
                    name: 'offset',
                    options: {
                      offset: [0, 6],
                    },
                  },
                ],
              },
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                verticalAlign: 'middle',
                lineHeight: 0,
              }}
            >
              <IconButton
                onClick={() => deleteProcess(params.row.id)}
                style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                disabled
              >
                <DeleteForeverOutlinedIcon />
              </IconButton>
            </span>
          </Tooltip>
        </Box>
      ),
    },
  ];

  const rows = filteredProcesses.map((process) => {

    const processDocuments = documents ? documents.filter((document) => document.process.id === process.id) : [];
    const processEvidences = evidences ? evidences.filter((evidence) => evidence.process.id === process.id) : [];
    const processIndicatorGroups = indicatorGroups ? indicatorGroups.filter((indicatorGroup) => indicatorGroup.process.id === process.id) : [];
    const processIndicators = indicators ? indicators.filter((indicator) => indicator.indicatorGroup && processIndicatorGroups.some((group) => group.id === indicator.indicatorGroup.id)) : [];

    return {
      id: process.id,
      type: process.type,
      coding: process.coding,
      process_name: process.process_name,
      responsible_unit: process.responsible_unit,
      responsible_unit_name: process.responsible_unit.unit_name,
      version: process.version,
      approval_date: process.approval_date,
      n_documents: processDocuments.length + (process.linked_documents ? process.linked_documents.length : 0) + (process.linked_evidences ? process.linked_evidences.length : 0),
      documents: processDocuments,
      linked_documents: process.linked_documents,
      linked_evidences: process.linked_evidences,
      n_evidences: processEvidences.length,
      evidences: processEvidences,
      n_indicators: processIndicators.length,
      indicators: processIndicators,
      indicatorGroups: processIndicatorGroups,
      process_father: process.process_father ? `${process.process_father.coding} ${process.process_father.process_name}` : '-',
    };
  });


  const paginationModel = { page: 0, pageSize: 25 };

  // End of DataGrid columns and rows

  const [openUnit, setOpenUnit] = useState(false);
  const [unit, setUnit] = useState();

  const handleClickOpenUnit = (unit) => {
    setUnit(unit);
    setOpenUnit(true);
  };
  const handleCloseUnit = () => {
    setOpenUnit(false);
  };


  const [openDocument, setOpenDocument] = useState(false);
  const [document, setDocument] = useState();
  const [linkedDocument, setLinkedDocument] = useState();
  const [linkedEvidence, setLinkedEvidence] = useState();

  const handleClickOpenDocument = (document, linked_documents, linked_evidences) => {
    setDocument(document);
    setLinkedDocument(linked_documents);
    setLinkedEvidence(linked_evidences);
    setOpenDocument(true);
  };
  const handleCloseDocument = () => {
    setOpenDocument(false);
  };

  const [openEvidence, setOpenEvidence] = useState(false);
  const [evidence, setEvidence] = useState();

  const handleClickOpenEvidence = (evidence) => {
    setEvidence(evidence);
    setOpenEvidence(true);
  };

  const handleCloseEvidence = () => {
    setOpenEvidence(false);
  };

  const [openIndicator, setOpenIndicator] = useState(false);
  const [indicator, setIndicator] = useState();
  const [indicatorGroup, setIndicatorGroup] = useState();

  const handleClickOpenIndicator = (indicator, indicatorGroup) => {
    setIndicator(indicator);
    setIndicatorGroup(indicatorGroup);
    setOpenIndicator(true);
  };

  const handleCloseIndicator = () => {
    setOpenIndicator(false);
  };

  return (

    <Grid container spacing={2} size={12}>

      <React.Fragment>
        <BootstrapDialog
          onClose={handleCloseUnit}
          aria-labelledby="customized-dialog-title"
          open={openUnit}
          sx={{
            '& .MuiDialog-paper': {
              width: '400px',
              height: '400px',

            },
          }}
        >
          <DialogTitle sx={{ m: 0, p: 2, textAlign: "center" }} id="customized-dialog-title">
            INFORMACIÓN
          </DialogTitle>
          <IconButton
            aria-label="close"
            onClick={handleCloseUnit}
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
            {unit && (
              <div>
                <Typography gutterBottom fontWeight="bold">
                  Unidad:
                </Typography>
                <Typography gutterBottom>{unit.unit_name}</Typography>

                <Typography gutterBottom fontWeight="bold">
                  Responsable:
                </Typography>
                <Typography gutterBottom>{unit.responsible.username}</Typography>

                <Typography gutterBottom fontWeight="bold">
                  Personas autorizadas:
                </Typography>
                {unit.authorizedUsers.map((user, index) => (
                  <Typography gutterBottom key={index}>
                    <li>{user.username}</li>
                  </Typography>
                ))}
              </div>
            )}

          </DialogContent>
          <DialogActions>
            <Button autoFocus onClick={handleCloseUnit}>
              CERRAR
            </Button>
          </DialogActions>
        </BootstrapDialog>
      </React.Fragment>



      <React.Fragment>
        <BootstrapDialog
          onClose={handleCloseDocument}
          aria-labelledby="customized-dialog-title"
          open={openDocument}
          sx={{
            '& .MuiDialog-paper': {
              width: '400px',
              height: '400px',

            },
          }}
        >
          <DialogTitle sx={{ m: 0, p: 2, textAlign: "center" }} id="customized-dialog-title">
            DOCUMENTOS DE REFERENCIA
          </DialogTitle>
          <IconButton
            aria-label="close"
            onClick={handleCloseDocument}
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
            <div>
              {(
                (document && document.length > 0) ||
                (linkedDocument && linkedDocument.length > 0) ||
                (linkedEvidence && linkedEvidence.length > 0)
              ) ? (
                <>
                  {document && document.map((doc, index) => (
                    <Typography gutterBottom key={index}>
                      <li>
                        {doc.coding + ' ' + doc.document_name}
                      </li>
                    </Typography>
                  ))}

                  {linkedDocument && linkedDocument.map((doc, index) => (
                    <Typography gutterBottom key={index}>
                      <li>

                        {doc.coding + ' ' + doc.document_name}
                      </li>
                    </Typography>
                  ))}

                  {linkedEvidence && linkedEvidence.map((evi, index) => (
                    <Typography gutterBottom key={index}>
                      <li>

                        {evi.coding + ' ' + evi.evidence_name}
                      </li>
                    </Typography>
                  ))}
                </>
              ) : (
                <Typography gutterBottom>No tiene documentos de referencia</Typography>
              )}
            </div>
          </DialogContent>
          <DialogActions>
            <Button autoFocus onClick={handleCloseDocument}>
              CERRAR
            </Button>
          </DialogActions>
        </BootstrapDialog>
      </React.Fragment>

      <React.Fragment>
        <BootstrapDialog
          onClose={handleCloseEvidence}
          aria-labelledby="customized-dialog-title"
          open={openEvidence}
          sx={{
            '& .MuiDialog-paper': {
              width: '400px',
              height: '400px',
            },
          }}
        >
          <DialogTitle sx={{ m: 0, p: 2, textAlign: "center" }} id="customized-dialog-title">
            EVIDENCIAS
          </DialogTitle>
          <IconButton
            aria-label="close"
            onClick={handleCloseEvidence}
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
            <div>
              {evidence && evidence.length > 0 ? (
                evidence.map((evi, index) => (
                  <Typography gutterBottom key={index}>
                    <li>

                      {evi.coding + ' ' + evi.evidence_name}
                    </li>
                  </Typography>
                ))
              ) : (
                <Typography gutterBottom>No tiene evidencias</Typography>
              )}
            </div>

          </DialogContent>
          <DialogActions>
            <Button autoFocus onClick={handleCloseEvidence}>
              CERRAR
            </Button>
          </DialogActions>
        </BootstrapDialog>
      </React.Fragment>

      <React.Fragment>
        <BootstrapDialog
          onClose={handleCloseIndicator}
          aria-labelledby="customized-dialog-title"
          open={openIndicator}
          sx={{
            '& .MuiDialog-paper': {
              width: '400px',
              height: '400px',
            },
          }}
        >
          <DialogTitle sx={{ m: 0, p: 2, textAlign: 'center' }} id="customized-dialog-title">
            INDICADORES
          </DialogTitle>
          <IconButton
            aria-label="close"
            onClick={handleCloseIndicator}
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
            <div>
              {indicatorGroup && indicatorGroup.length > 0 ? (
                indicatorGroup.map((group, index) => (
                  <div key={index}>
                    <Typography fontWeight="bold" gutterBottom>
                      {group.indicator_group_name}
                    </Typography>
                    {indicator && indicator.length > 0 ? (
                      indicator
                        .filter(ind => ind.indicatorGroup && ind.indicatorGroup.id === group.id)
                        .map((ind, indIndex) => (
                          <Typography gutterBottom key={indIndex}>
                            <li>

                              {ind.coding + ' ' + ind.indicator_name}
                            </li>
                          </Typography>
                        ))
                    ) : (
                      <Typography gutterBottom>No tiene indicadores</Typography>
                    )}
                  </div>
                ))
              ) : (
                <Typography gutterBottom>No hay grupos de indicadores</Typography>
              )}
            </div>
          </DialogContent>
          <DialogActions>
            <Button autoFocus onClick={handleCloseIndicator}>
              CERRAR
            </Button>
          </DialogActions>
        </BootstrapDialog>
      </React.Fragment>


      <Grid size={80}>
        <Box display="flex" justifyContent="center">
          <Typography variant="h4" gutterBottom>
            Gestión de Procesos y Subprocesos del SAIC {localStorage.getItem('databaseName').match(/(\d{4}_\d{4})$/)[0] || ''}
          </Typography>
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

      {Array.isArray(filteredProcesses) && filteredProcesses.length > 0 ? (
        <Paper sx={{ width: '100%' }}>
          <DataGrid
            localeText={esES.components.MuiDataGrid.defaultProps.localeText}
            rows={rows}
            columns={columns}
            initialState={{ pagination: { paginationModel } }}
            pageSizeOptions={[25, 50, 100]}
          />
        </Paper>
      ) : (
        <Typography variant="body1" gutterBottom>
          Procesos o subprocesos no encontrados
        </Typography>
      )}

      {dbstate === 'Abierto' ? (<Grid size={80}>
        <Button
          variant="contained"
          onClick={navigateAddProcess}
          fullWidth
        >
          <Typography variant="button">Añadir Proceso/Subproceso</Typography>
        </Button>
      </Grid>
      ) : null}
    </Grid>
  );
}

export default ProcessManagementPage;