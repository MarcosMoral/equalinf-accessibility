// components/UserManagementPage.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DocumentInstanceService from '../service/instances/DocumentInstanceService';
import EvidenceInstanceService from '../service/instances/EvidenceInstanceService';
import SAICService from '../service/SAICService';

//Imports for the search bar
import { styled, alpha } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';

// imports for styled components
import { Box, Button, Typography, Paper } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { esES } from '@mui/x-data-grid/locales';
import Grid from '@mui/material/Grid2';

import UploadIcon from '@mui/icons-material/Upload';
import Tooltip from '@mui/material/Tooltip';

//Imports for popup
import IconButton from '@mui/material/IconButton';

// imports for Modal
import Modal from '@mui/material/Modal';
import CloseIcon from '@mui/icons-material/Close';
import LoadDocInstance from '../instancepage/elementsInstances/LoadDocInstance';
import LoadLinkDocInstance from '../instancepage/elementsInstances/LoadLinkDocInstance';
import LoadEviInstance from '../instancepage/elementsInstances/LoadEviInstance';

//Imports for Dialog
import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Backdrop, CircularProgress, useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';

import { useDatabase } from '../../context/DatabaseContext';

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


function ChangeStateToClosePage() {
  const { SAICId } = useParams();
  const navigate = useNavigate();
  const { databaseName } = useDatabase();

  const [filteredDocuments, setFilteredDocuments] = useState([]); // Lista auxiliar filtrada
  const [filteredEvidences, setFilteredEvidences] = useState([]); // Lista auxiliar filtrada

  const [Documents, setDocuments] = useState([]); // Lista completa de documentos
  const [Evidences, setEvidences] = useState([]); // Lista completa de evidencias

  const [selectedDoc, setSelectedDoc] = useState(null);
  const [selectedEvi, setSelectedEvi] = useState(null);

  const dbstate = 'Cerrado'; // Valor fijo para esta página

  const [docName, setDocName] = useState('')  // Valor del input de búsqueda
  const [eviName, setEviName] = useState(''); // Valor del input de búsqueda para evidencias vinculadas

  // Función para normalizar cadenas (eliminar acentos, convertir a minúsculas, etc.)
  const normalizeString = (str) => {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  };

  const handleDocSearchChange = async (e) => {
    const docName = e.target.value;
    setDocName(docName);
    if (docName) {
      const normalizedName = normalizeString(docName);
      const filtered = Documents.filter((doc) =>
        normalizeString(doc.serializedInfo).includes(normalizedName)
      );
      setFilteredDocuments(filtered);
    } else {
      setFilteredDocuments(Documents);
    }
  };
  const handleEviSearchChange = async (e) => {
    const eviName = e.target.value;
    setEviName(eviName);
    if (eviName) {
      const normalizedName = normalizeString(eviName);
      const filtered = Evidences.filter((evi) =>
        normalizeString(evi.serializedInfo).includes(normalizedName)
      );
      setFilteredEvidences(filtered);
    } else {
      setFilteredEvidences(Evidences);
    }
  };

  useEffect(() => {
    fetchDocs();
    fetchEvis();
  }, []);

  const fetchDocs = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await DocumentInstanceService.getInvalidDocumentInstances(databaseName, token);

      const documentsWithSerializedInfo = response.documentInstances ? response.documentInstances.map((doc) => {
        let serializedInfo = '';
        serializedInfo += doc.type || '';
        serializedInfo += doc.coding || '';
        serializedInfo += doc.document_name || '';
        serializedInfo += doc.modified_date || '';
        return {
          ...doc,
          serializedInfo,
        };
      })
        : [];
      setDocuments(documentsWithSerializedInfo);
      setFilteredDocuments(documentsWithSerializedInfo); // Inicializa la lista filtrada
    } catch (error) {
      console.error('Error fetching documents:', error);
    }
  };
  const fetchEvis = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await EvidenceInstanceService.getInvalidEvidenceInstances(databaseName, token);

      const evidencesWithSerializedInfo = response.evidenceInstances ? response.evidenceInstances.map((evi) => {
        let serializedInfo = '';
        serializedInfo += evi.coding || '';
        serializedInfo += evi.evidence_name || '';
        serializedInfo += evi.modified_date || '';
        return {
          ...evi,
          serializedInfo, // Campo para búsquedas
        };
      })
        : [];
      setEvidences(evidencesWithSerializedInfo);
      setFilteredEvidences(evidencesWithSerializedInfo); // Inicializa la lista filtrada
    } catch (error) {
      console.error('Error fetching evidences:', error);
    }
  };



  const paginationModel = { page: 0, pageSize: 25 };
  const [paginationModelDoc, setPaginationModelDoc] = useState(paginationModel);
  const handlePaginationChangeDoc = (newPaginationModel) => { setPaginationModelDoc(newPaginationModel); };

  const [paginationModelEvi, setPaginationModelEvi] = useState(paginationModel);
  const handlePaginationChangeEvi = (newPaginationModel) => { setPaginationModelEvi(newPaginationModel); };

  // DataGrid columns and rows                      DOCUMENTOS DE REFERENCIA
  const navigateDoc = (docId, type) => {
    const selectedDoc = Documents.find(doc => doc.id === docId);
    setSelectedDoc(selectedDoc);
    if (type === 'Enlace') {
      handleOpenModalDocLink();
    }
    else {
      handleOpenModalDoc();
    }
  };

  const columnsDoc = [
    { field: 'coding', headerName: 'Codificación', flex: 1, minWidth: 240 },
    { field: 'type', headerName: 'Tipo', sortable: false, flex: 1, minWidth: 120 },
    { field: 'document_name', headerName: 'Nombre', sortable: false, flex: 1, minWidth: 240 },
    {
      field: 'actions',
      headerName: 'Acciones',
      sortable: false,
      renderCell: (params) => (
        <>
          <Tooltip title={"Rellenar"} arrow>
            <IconButton
              onClick={() => navigateDoc(params.row.id, params.row.type)}
              style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
            >
              {<UploadIcon />}
            </IconButton>
          </Tooltip>
        </>
      ),
    },
  ];
  const rowsDoc = filteredDocuments.map((doc) => {
    return {
      id: doc.id,
      coding: doc.coding,
      type: doc.type,
      document_name: doc.document_name,
    };
  });
  // End of DataGrid columns and rows

  // DataGrid columns and rows                      EVIDENCIAS
  const navigateEvi = (eviId) => {
    const selectedEvi = Evidences.find(evi => evi.id === eviId);
    setSelectedEvi(selectedEvi);
    handleOpenModalEvi();
  };

  const columnsEvi = [
    { field: 'coding', headerName: 'Codificación', flex: 1, minWidth: 380 },
    { field: 'evidence_name', headerName: 'Nombre', sortable: false, flex: 1, minWidth: 380 },
    {
      field: 'actions',
      headerName: 'Acciones',
      sortable: false,
      renderCell: (params) => (
        <>
          <Tooltip title="Rellenar" arrow>
            <IconButton
              onClick={() => navigateEvi(params.row.id)}
              style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
            >
              <UploadIcon />
            </IconButton>
          </Tooltip>
        </>
      ),
    },
  ];
  const rowsEvi = filteredEvidences.map((evi) => {
    return {
      id: evi.id,
      coding: evi.coding,
      evidence_name: evi.evidence_name,
    };
  });
  // End of DataGrid columns and rows

  const [openModalDoc, setOpenModalDoc] = useState(false);
  const handleOpenModalDoc = () => {
    setOpenModalDoc(true);
  };
  const handleCloseModalDoc = (imAdd) => {
    let confirmClose = true;
    if (!imAdd) confirmClose = window.confirm('¿Seguro que quieres cerrar? No se guardarán los cambios.');
    else fetchDocs();
    if (confirmClose) setOpenModalDoc(false);
  };

  const [openModalDocLink, setOpenModalDocLink] = useState(false);
  const handleOpenModalDocLink = () => {
    setOpenModalDocLink(true);
  };
  const handleCloseModalDocLink = (imAdd) => {
    let confirmClose = true;
    if (!imAdd) confirmClose = window.confirm('¿Seguro que quieres cerrar? No se guardarán los cambios.');
    else fetchDocs();
    if (confirmClose) setOpenModalDocLink(false);
  };

  const [openModalEvi, setOpenModalEvi] = useState(false);
  const handleOpenModalEvi = () => {
    setOpenModalEvi(true);
  };
  const handleCloseModalEvi = (imAdd) => {
    let confirmClose = true;
    if (!imAdd) confirmClose = window.confirm('¿Seguro que quieres cerrar? No se guardarán los cambios.');
    else fetchEvis();
    if (confirmClose) setOpenModalEvi(false);
  };


  const [timeLeft, setTimeLeft] = useState(5); // Tiempo en segundos
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);
  const [loading, setLoading] = useState(false); // Estado para el Backdrop

  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('lg'));

  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (open) {
      setTimeLeft(15); // Reiniciar el temporizador al abrir
      setIsButtonDisabled(true); // Deshabilitar el botón inicialmente

      // Temporizador que decrementa cada segundo
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer); // Detener el temporizador al llegar a 0
            setIsButtonDisabled(false); // Habilitar el botón
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      // Limpiar el temporizador si el popup se cierra
      return () => clearInterval(timer);
    }
  }, [open]);

  const handleConfirm = async () => {
    const dbdata = { databaseName: databaseName };
    try {
      const token = localStorage.getItem('token');
      await SAICService.changeToClosed(dbdata, token);
      localStorage.setItem('state', 'Cerrado');
    } catch (error) {
      console.error('Error closing SAIC:', error);
    }
    setOpen(false); // Cerrar el diálogo después de confirmar
  };
  const handleConfirmWithLoading = async () => {
    setLoading(true); // Mostrar el Backdrop
    try {
      await handleConfirm(); // Ejecutar la función de confirmación
      navigate('/principalPage');
    } catch (error) {
      console.error('Error al confirmar:', error);
    } finally {
      setLoading(false); // Ocultar el Backdrop
    }
  };

  return (
    <Grid container spacing={2} size={12}>
      <Modal
        id="popupDoc"
        open={openModalDoc}
        onClose={() => { handleCloseModalDoc(false) }}
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
      >
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 1000,
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            borderRadius: '10px',
            maxHeight: '90vh',
            maxWidth: '90vw',
            overflow: 'auto',
          }}
        >
          <IconButton
            aria-label="close"
            onClick={() => { handleCloseModalDoc(false) }}
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
            }}
          >
            <CloseIcon />
          </IconButton>
          <LoadDocInstance handleCloseModal={handleCloseModalDoc} selectedDoc={selectedDoc} dbstate={dbstate} />
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
            <Button
              onClick={() => { handleCloseModalDoc(false) }}
              variant="outlined"
            >
              Cerrar
            </Button>
          </Box>
        </Box>
      </Modal>

      <Modal
        id="popupDocLink"
        open={openModalDocLink}
        onClose={() => { handleCloseModalDocLink(false) }}
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
      >
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 1000,
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            borderRadius: '10px',
            maxHeight: '90vh',
            maxWidth: '90vw',
            overflow: 'auto',
          }}
        >
          <IconButton
            aria-label="close"
            onClick={() => { handleCloseModalDocLink(false) }}
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
            }}
          >
            <CloseIcon />
          </IconButton>
          <LoadLinkDocInstance handleCloseModal={handleCloseModalDocLink} selectedDoc={selectedDoc} dbstate={dbstate} />
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
            <Button
              onClick={() => { handleCloseModalDocLink(false) }}
              variant="outlined"
            >
              Cerrar
            </Button>
          </Box>
        </Box>
      </Modal>

      <Modal
        id="popupEvi"
        open={openModalEvi}
        onClose={() => { handleCloseModalEvi(false) }}
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
      >
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 1000,
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            borderRadius: '10px',
            maxHeight: '90vh',
            maxWidth: '90vw',
            overflow: 'auto',
          }}
        >
          <IconButton
            aria-label="close"
            onClick={() => { handleCloseModalEvi(false) }}
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
            }}
          >
            <CloseIcon />
          </IconButton>
          <LoadEviInstance handleCloseModal={handleCloseModalEvi} selectedEvi={selectedEvi} dbstate={dbstate} />
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
            <Button
              onClick={() => { handleCloseModalEvi(false) }}
              variant="outlined"
            >
              Cerrar
            </Button>
          </Box>
        </Box>
      </Modal>

      <Grid size={80}>
        <Typography variant="h4" gutterBottom align='center'>
          Cambio de estado a cerrado del SAIC: {databaseName}.
        </Typography>
      </Grid>

      <Grid size={80}>
        <Typography
          variant="overline"
          sx={{
            fontWeight: 'bold', // Negrita
            color: '#1976d2', // Color azul
          }}
        >
          {`Documentos de Referencia sin cumplimentar: ${Documents.filter(doc => !doc.linked).length}`}
        </Typography>
      </Grid>

      <Grid size={80}>
        <Typography variant="h6" gutterBottom>Documentos de Referencia</Typography>
        <Search>
          <SearchIconWrapper>
            <SearchIcon />
          </SearchIconWrapper>
          <StyledInputBase
            placeholder="Buscar documento de referencia"
            inputProps={{ 'aria-label': 'buscar documento de referencia' }}
            value={docName}
            onChange={handleDocSearchChange} // Manejador único
            fullWidth
          />
        </Search>
      </Grid>

      {Array.isArray(filteredDocuments) && filteredDocuments.length > 0 ? (
        <Paper sx={{ width: '100%' }}>
          <DataGrid
            autoHeight
            localeText={esES.components.MuiDataGrid.defaultProps.localeText}
            rows={rowsDoc}
            columns={columnsDoc}
            pageSizeOptions={[25, 50, 100]}
            paginationModel={paginationModelDoc}
            onPaginationModelChange={handlePaginationChangeDoc}
          />
        </Paper>
      ) : (
        <Typography variant="body1" gutterBottom>
          Documentos de referencia no encontrados
        </Typography>
      )}

      <Grid size={80}>
        <Typography
          variant="overline"
          sx={{
            fontWeight: 'bold', // Negrita
            color: '#1976d2', // Color azul
          }}
        >
          {`Evidencias sin cumplimentar: ${Evidences.length}`}
        </Typography>
      </Grid>

      <Grid size={80}>
        <Typography variant="h6" gutterBottom>Evidencias</Typography>
        <Search>
          <SearchIconWrapper>
            <SearchIcon />
          </SearchIconWrapper>
          <StyledInputBase
            placeholder="Buscar evidencias"
            inputProps={{ 'aria-label': 'buscar evidencias' }}
            value={eviName}
            onChange={handleEviSearchChange}
            fullWidth
          />
        </Search>
      </Grid>

      {Array.isArray(filteredEvidences) && filteredEvidences.length > 0 ? (
        <Paper sx={{ width: '100%' }}>
          <DataGrid
            autoHeight
            localeText={esES.components.MuiDataGrid.defaultProps.localeText}
            rows={rowsEvi}
            columns={columnsEvi}
            pageSizeOptions={[25, 50, 100]}
            paginationModel={paginationModelEvi}
            onPaginationModelChange={handlePaginationChangeEvi}
          />
        </Paper>
      ) : (
        <Typography variant="body1" gutterBottom>
          Evidencias no encontradas
        </Typography>
      )}

      <Tooltip title={(Documents.length > 0) || (Evidences.length > 0) ? "No se puede cerrar el SAIC hasta que se hayan cumplimentado o justificado todos los documentos de referencia y evidencias." : ""} arrow placement="top">
        <Box component="span" sx={{ display: 'block', width: '100%' }}>
          <Button
            variant="contained"
            fullWidth
            onClick={() => setOpen(true)}
            disabled={(Documents.length > 0) || (Evidences.length > 0)}
          >
            Cerrar SAIC
          </Button>
        </Box>
      </Tooltip>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        //fullWidth={fullScreen}
        maxWidth={'lg'}
        PaperProps={{
          component: 'form',
          onSubmit: (event) => {
            event.preventDefault();
            if (!isButtonDisabled) {
              handleConfirmWithLoading(); // Confirmar con el overlay de carga
            }
          },
          sx: { backgroundImage: 'none' },
        }}
      >
        <DialogTitle>
          <b> Confirmar cerrar el SAIC {databaseName} </b>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <DialogContentText color='warning'>
              Esta acción cerrara permanentemente el SAIC seleccionado. <br />
              ¿Estás seguro de que deseas CERRAR el SAIC? <br />
              {isButtonDisabled && (`Se habilitará el botón "Cerrar" en ${timeLeft} segundos.`)}
            </DialogContentText>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancelar</Button>
          <Button variant="contained" type="submit" disabled={isButtonDisabled}>
            {isButtonDisabled ? `Esperando (${timeLeft} seg)` : 'Cerrar'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Backdrop para bloquear la interacción */}
      <Backdrop
        open={loading}
        sx={{
          color: '#fff',
          zIndex: (theme) => theme.zIndex.modal + 1, // Aseguramos que sea más alto que el Dialog
        }}
      //onClick={() => setLoading(false)}
      >
        <CircularProgress color="inherit" size="4rem" />
      </Backdrop>

    </Grid >
  );
}

export default ChangeStateToClosePage;