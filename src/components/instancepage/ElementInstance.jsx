// components/UserManagementPage.js
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import DocumentInstanceService from '../service/instances/DocumentInstanceService';
import EvidenceInstanceService from '../service/instances/EvidenceInstanceService';
import IndicatorInstanceService from '../service/instances/IndicatorInstanceService';
import UserService from '../service/UserService';

//Imports for the search bar
import { styled, alpha } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';

// imports for styled components
import { Box, Button, Typography, Paper, LinearProgress } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { esES } from '@mui/x-data-grid/locales';
import Grid from '@mui/material/Grid2';

import UploadIcon from '@mui/icons-material/Upload';
import DownloadIcon from '@mui/icons-material/Download';
import Tooltip from '@mui/material/Tooltip';

//Imports for popup
import IconButton from '@mui/material/IconButton';

// imports for ToggleButton
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

// imports for Modal
import Modal from '@mui/material/Modal';
import CloseIcon from '@mui/icons-material/Close';
import LoadIndInstance from './elementsInstances/LoadIndInstance';
import LoadDocInstance from './elementsInstances/LoadDocInstance';
import LoadEviInstance from './elementsInstances/LoadEviInstance';
import LoadLinkDocInstance from './elementsInstances/LoadLinkDocInstance';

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
  const { processId } = useParams();
  const [process, setProcess] = useState([]); // Lista completa de procesos
  const [filteredDocuments, setFilteredDocuments] = useState([]); // Lista auxiliar filtrada
  const [filteredLinkedEvidences, setFilteredLinkedEvidences] = useState([]); // Lista auxiliar filtrada
  const [filteredEvidences, setFilteredEvidences] = useState([]); // Lista auxiliar filtrada
  const [filteredIndicators, setFilteredIndicators] = useState([]); // Lista auxiliar filtrada
  const [profileInfo, setProfileInfo] = useState({});

  const [Documents, setDocuments] = useState([]); // Lista completa de documentos
  const [LinkedEvidences, setLinkedEvidences] = useState([]); // Lista completa de evidencias vinculadas
  const [Evidences, setEvidences] = useState([]); // Lista completa de evidencias
  const [Indicators, setIndicators] = useState([]); // Lista completa de indicadores

  const [selectedIndGroup, setSelectedIndGroup] = useState(null);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [selectedEvi, setSelectedEvi] = useState(null);

  const [dbstate, setDbstate] = useState(''); // Estado de la base de datos

  const [name, setName] = useState('')  // Valor del input de búsqueda
  const [linkedEviSearch, setLinkedEviSearch] = useState(''); // Valor del input de búsqueda para evidencias vinculadas

  // Función para normalizar cadenas (eliminar acentos, convertir a minúsculas, etc.)
  const normalizeString = (str) => {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  };

  const handleInputChange = async (e) => {
    const name = e.target.value;
    setName(name);

    if (name) {
      const normalizedName = normalizeString(name);
      if (instance === 'doc') {
        const filtered = Documents.filter((doc) =>
          normalizeString(doc.serializedInfo).includes(normalizedName)
        );
        setFilteredDocuments(filtered);
      } else if (instance === 'evi') {
        const filtered = Evidences.filter((evi) =>
          normalizeString(evi.serializedInfo).includes(normalizedName)
        );
        setFilteredEvidences(filtered);
      } else if (instance === 'ind') {
        const filtered = Indicators.filter((ind) =>
          normalizeString(ind.serializedInfo).includes(normalizedName)
        );
        setFilteredIndicators(filtered);
      }
    } else {
      // Restaura las listas originales si no hay texto en la barra de búsqueda
      setFilteredDocuments(Documents);
      setFilteredEvidences(Evidences);
      setFilteredIndicators(Indicators);
    }
  };
  const handleLinkedEviSearchChange = async (event) => {
    const name = event.target.value;
    setLinkedEviSearch(name);

    if (name) {
      const normalizedName = normalizeString(name);
      const filtered = LinkedEvidences.filter((evi) =>
        normalizeString(evi.serializedInfo).includes(normalizedName)
      );
      setFilteredLinkedEvidences(filtered);
    } else {
      setFilteredLinkedEvidences(LinkedEvidences);
    }
  };

  useEffect(() => {
    fetchProfileInfo();
    fetchProcess();
    fetchDocs();
    fetchEvis();
    fetchInds();
  }, []);

  const fetchProfileInfo = async () => {
    try {
      setDbstate(localStorage.getItem('state'));
      const token = localStorage.getItem('token'); // Retrieve the token from localStorage
      const response = await UserService.getYourProfile(token);
      setProfileInfo(response.user);
    } catch (error) {
      console.error('Error fetching profile information:', error);
    }
  };
  const fetchProcess = async () => {
    const processData = JSON.parse(sessionStorage.getItem('processData'));
    setProcess(processData || {});
  }
  const fetchDocs = async () => {
    try {
      const token = localStorage.getItem('token');
      const databaseName = localStorage.getItem('databaseName');
      const response = await DocumentInstanceService.getDocumentInstancesByProcessId(databaseName, processId, token);
      const linkedResponse = await DocumentInstanceService.getLinkedDocumentInstancesByProcessId(databaseName, processId, token);

      const documentsWithSerializedInfo = response.documentInstances ? response.documentInstances.map((doc) => {
        let serializedInfo = '';
        serializedInfo += doc.type || '';
        serializedInfo += doc.coding || '';
        serializedInfo += doc.document_name || '';
        serializedInfo += doc.modified_date || '';
        return {
          ...doc,
          serializedInfo,
          linked: false, // Indica que no es un documento vinculado
        };
      })
        : [];
      const linkedDocumentsWithSerializedInfo = linkedResponse.documentInstances ? linkedResponse.documentInstances.map((doc) => {
        let serializedInfo = '';
        serializedInfo += doc.type || '';
        serializedInfo += doc.coding || '';
        serializedInfo += doc.document_name || '';
        serializedInfo += doc.modified_date || '';
        serializedInfo += 'Linked';
        return {
          ...doc,
          serializedInfo,
          linked: true, // Indica que es un documento vinculado
        };
      })
        : [];

      setDocuments([...documentsWithSerializedInfo, ...linkedDocumentsWithSerializedInfo]);
      setFilteredDocuments([...documentsWithSerializedInfo, ...linkedDocumentsWithSerializedInfo]); // Inicializa la lista filtrada
    } catch (error) {
      console.error('Error fetching documents:', error);
    }
  };
  const fetchEvis = async () => {
    try {
      const token = localStorage.getItem('token');
      const databaseName = localStorage.getItem('databaseName');
      const response = await EvidenceInstanceService.getEvidenceInstancesByProcessId(databaseName, processId, token);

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

      const linkedResponse = await EvidenceInstanceService.getLinkedEvidenceInstancesByProcessId(databaseName, processId, token);
      const linkedEvidencesWithSerializedInfo = linkedResponse.evidenceInstances ? linkedResponse.evidenceInstances.map((evi) => {
        let serializedInfo = '';
        serializedInfo += evi.coding || '';
        serializedInfo += evi.evidence_name || '';
        serializedInfo += evi.modified_date || '';
        serializedInfo += 'Linked';
        return {
          ...evi,
          serializedInfo,
          linked: true, // Indica que es una evidencia vinculada
        };
      })
        : [];

      setLinkedEvidences([...linkedEvidencesWithSerializedInfo]);
      setFilteredLinkedEvidences([...linkedEvidencesWithSerializedInfo]); // Inicializa la lista filtrada
    } catch (error) {
      console.error('Error fetching evidences:', error);
    }
  };
  const fetchInds = async () => {
    try {
      const token = localStorage.getItem('token');
      const databaseName = localStorage.getItem('databaseName');
      const response = await IndicatorInstanceService.getIndicatorInstancesByProcessId(databaseName, processId, token);
      if (!response.indicatorInstances) {
        setIndicators([]);
        setFilteredIndicators([]);
        return;
      }
      // Agrupar los indicadores por grupo
      const groupedIndicators = {};
      response.indicatorInstances.forEach((ind) => {
        const groupId = ind.indicatorGroup?.coding || 'Sin Código';

        if (!groupedIndicators[groupId]) {
          groupedIndicators[groupId] = {
            id: groupId, // Usamos el código del grupo como ID
            coding: ind.indicatorGroup?.coding || 'Sin Código',
            indicator_group_name: ind.indicatorGroup?.indicator_group_name || 'Sin Nombre',
            origin: ind.indicatorGroup?.origin?.origin_name || 'Sin proveedor de datos',
            indicators: [], // Lista de indicadores dentro del grupo
            serializedInfo: '', // Campo para búsqueda
          };
        }
        groupedIndicators[groupId].indicators.push(ind);
      });

      // Convertir a un array y agregar el campo serializedInfo
      const indicatorGroups = Object.values(groupedIndicators).map(group => {
        const serializedInfo = `${group.coding}${group.indicator_group_name}${group.origin}${group.indicators.length}${group.valid}`;
        return {
          ...group,
          num_indicators: group.indicators.length, // Cantidad de indicadores en el grupo
          serializedInfo, // Guardamos el campo concatenado para búsquedas
        };
      });

      setIndicators(indicatorGroups);
      setFilteredIndicators(indicatorGroups);
    } catch (error) {
      console.error('Error fetching indicators:', error);
    }
  };



  const paginationModel = { page: 0, pageSize: 25 };
  const [paginationModelDoc, setPaginationModelDoc] = React.useState(() => {
    const savedPagination = localStorage.getItem("docModelPag");
    return savedPagination
      ? JSON.parse(savedPagination)
      : paginationModel;
  });
  const handlePaginationChangeDoc = (newPaginationModel) => {
    setPaginationModelDoc(newPaginationModel);
    localStorage.setItem("docModelPag", JSON.stringify(newPaginationModel));
  };
  const [paginationModelEvi, setPaginationModelEvi] = React.useState(() => {
    const savedPagination = localStorage.getItem("eviModelPag");
    return savedPagination
      ? JSON.parse(savedPagination)
      : paginationModel;
  });
  const handlePaginationChangeEvi = (newPaginationModel) => {
    setPaginationModelEvi(newPaginationModel);
    localStorage.setItem("eviModelPag", JSON.stringify(newPaginationModel));
  };
  const [paginationModelInd, setPaginationModelInd] = React.useState(() => {
    const savedPagination = localStorage.getItem("indModelPag");
    return savedPagination
      ? JSON.parse(savedPagination)
      : paginationModel;
  });
  const handlePaginationChangeInd = (newPaginationModel) => {
    setPaginationModelInd(newPaginationModel);
    localStorage.setItem("indModelPag", JSON.stringify(newPaginationModel));
  };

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
      field: 'responsible',
      headerName: (
        <div style={{ whiteSpace: 'pre-line' }}>
          ¿Es mi unidad responsable{'\n'}de actualizar este documento?
        </div>
      ),
      sortable: false,
      flex: 1, minWidth: 220
    },
    {
      field: 'valid',
      headerName: (
        <div style={{ whiteSpace: 'pre-line' }}>
          ¿El documento ha{'\n'}sido actualizado o{'\n'}validado este año?
        </div>
      ),
      sortable: false,
      flex: 1, minWidth: 150
    },
    { field: 'modified_date', headerName: 'Fecha de Actualización', sortable: false, flex: 1, minWidth: 180 },
    { field: 'linked', headerName: 'Vinculado', flex: 1, minWidth: 100, renderCell: (params) => (<span>{params.row.linked ? 'Sí' : 'No'}</span>) },
    {
      field: 'actions',
      headerName: 'Acciones',
      sortable: false,
      flex: 1, minWidth: 90,
      renderCell: (params) => (
        <>
          <Tooltip title={(params.row.linked || (dbstate === 'Cerrado' && !UserService.adminOnly())) ? "Descargar" : "Rellenar"} arrow>
            <IconButton
              onClick={() => navigateDoc(params.row.id, params.row.type)}
              style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
            >
              {(params.row.linked || (dbstate === 'Cerrado' && !UserService.adminOnly())) ? <DownloadIcon /> : <UploadIcon />}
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
      responsible: doc.responsible_update.authorizedUsers.some(user => user.username === profileInfo.username) || doc.responsible_update.responsible.username === profileInfo.username ? 'Sí' : 'No',
      valid: doc.valid ? 'Sí' : 'No',
      modified_date: doc.modified_date ? doc.modified_date : '-',
      linked: doc.linked, // Indica si es un documento vinculado
    };
  });
  // End of DataGrid columns and rows

  // DataGrid columns and rows                      DOCUMENTOS DE REFERENCIA - EVIDENCIAS LINKEADAS
  const navigateLinkedEviDoc = (eviId) => {
    const selectedEvi = LinkedEvidences.find(evi => evi.id === eviId);
    setSelectedEvi(selectedEvi);
    handleOpenModalEvi();
  };

  const columnsLinkedEviDoc = [
    { field: 'coding', headerName: 'Codificación', flex: 1, minWidth: 380 },
    { field: 'evidence_name', headerName: 'Nombre', sortable: false, flex: 1, minWidth: 380 },
    { field: 'modified_date', headerName: 'Fecha de Actualización', sortable: false, flex: 1, minWidth: 240 },
    { field: 'linked', headerName: 'Vinculado', flex: 1, minWidth: 100, renderCell: (params) => (<span>{params.row.linked ? 'Sí' : 'No'}</span>) },
    {
      field: 'actions',
      headerName: 'Acciones',
      sortable: false,
      renderCell: (params) => (
        <>
          <Tooltip title="Descargar" arrow>
            <IconButton
              onClick={() => navigateLinkedEviDoc(params.row.id)}
              style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
            >
              <DownloadIcon />
            </IconButton>
          </Tooltip>
        </>
      ),
    },
  ];
  const rowsLinkedEviDoc = filteredLinkedEvidences.map((evi) => {
    return {
      id: evi.id,
      coding: evi.coding,
      evidence_name: evi.evidence_name,
      modified_date: evi.modified_date ? evi.modified_date : '-',
      linked: evi.linked, // Indica si es un documento vinculado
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
    { field: 'modified_date', headerName: 'Fecha de Actualización', sortable: false, flex: 1, minWidth: 240 },
    {
      field: 'actions',
      headerName: 'Acciones',
      sortable: false,
      renderCell: (params) => (
        <>
          <Tooltip title={(dbstate === 'Cerrado' && !UserService.adminOnly()) ? "Descargar" : "Rellenar"} arrow>
            <IconButton
              onClick={() => navigateEvi(params.row.id)}
              style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
            >
              {(dbstate === 'Cerrado' && !UserService.adminOnly()) ? <DownloadIcon /> : <UploadIcon />}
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
      modified_date: evi.modified_date ? evi.modified_date : '-',
    };
  });
  // End of DataGrid columns and rows

  // DataGrid columns and rows                      INIDCADORES
  const navigateInd = (groupId) => {
    const selectedGroup = Indicators.find(group => group.id === groupId);
    setSelectedIndGroup(selectedGroup); // Guardar todos los indicadores del grupo
    handleOpenModalInd();
  };

  const columnsInd = [
    { field: 'coding', headerName: 'Código del Grupo', flex: 1, minWidth: 240 },
    { field: 'num_indicators', headerName: 'N° de Indicadores', flex: 1, minWidth: 140 },
    { field: 'indicator_group_name', headerName: 'Nombre del Grupo', sortable: false, flex: 1, minWidth: 280 },
    { field: 'origin', headerName: 'Proveedor de Datos', sortable: false, flex: 1, minWidth: 340 },
    {
      field: 'valid',
      headerName: (
        <div style={{ whiteSpace: 'pre-line' }}>
          ¿Hay indicadores{'\n'}pendientes{'\n'}de actualizar?
        </div>
      ),
      sortable: false,
      flex: 1, minWidth: 150
    },
    {
      field: 'actions',
      headerName: 'Acciones',
      sortable: false,
      renderCell: (params) => (
        <Tooltip title={(dbstate === 'Cerrado' && !UserService.adminOnly()) ? "Descargar" : "Rellenar"} arrow>
          <IconButton
            onClick={() => navigateInd(params.row.id)}
            style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
          >
            {(dbstate === 'Cerrado' && !UserService.adminOnly()) ? <DownloadIcon /> : <UploadIcon />}
          </IconButton>
        </Tooltip>
      ),
    },
  ];
  const rowsInd = filteredIndicators.map((group) => {
    return {
      id: group.id,
      coding: group.coding.split('[')[0],
      num_indicators: group.num_indicators,
      indicator_group_name: group.indicator_group_name,
      origin: group.origin,
      valid: group.indicators.every(ind => ind.valid) ? 'No' : 'Sí',
    };
  });
  // End of DataGrid columns and rows

  const [instance, setInstance] = React.useState(localStorage.getItem('instanceSelection') || 'doc');

  const handleInstance = (event, newinstance) => {
    if (newinstance !== null) {
      setInstance(newinstance);
      localStorage.setItem('instanceSelection', newinstance);
      localStorage.removeItem(`${instance}ModelPag`);
      if (instance === 'doc') setPaginationModelDoc(paginationModel);
      else if (instance === 'evi') setPaginationModelEvi(paginationModel);
      else setPaginationModelInd(paginationModel);
    }
  };

  const [openModalInd, setOpenModalInd] = useState(false);
  const handleOpenModalInd = () => {
    setOpenModalInd(true);
  };
  const handleCloseModalInd = (imAdd) => {
    let confirmClose = true;
    if ((dbstate === 'En curso' || (dbstate === 'Cerrado' && UserService.adminOnly()))) {
      if (!imAdd) confirmClose = window.confirm('¿Seguro que quieres cerrar? No se guardarán los cambios.');
      else window.location.reload();
    }
    if (confirmClose) setOpenModalInd(false);
  };

  const [openModalDoc, setOpenModalDoc] = useState(false);
  const handleOpenModalDoc = () => {
    setOpenModalDoc(true);
  };
  const handleCloseModalDoc = (imAdd) => {
    let confirmClose = true;
    if ((dbstate === 'En curso' || (dbstate === 'Cerrado' && UserService.adminOnly()))) {
      if (!imAdd) confirmClose = window.confirm('¿Seguro que quieres cerrar? No se guardarán los cambios.');
      else window.location.reload();
    }
    if (confirmClose) setOpenModalDoc(false);
  };

  const [openModalDocLink, setOpenModalDocLink] = useState(false);
  const handleOpenModalDocLink = () => {
    setOpenModalDocLink(true);
  };
  const handleCloseModalDocLink = (imAdd) => {
    let confirmClose = true;
    if ((dbstate === 'En curso' || (dbstate === 'Cerrado' && UserService.adminOnly()))) {
      if (!imAdd) confirmClose = window.confirm('¿Seguro que quieres cerrar? No se guardarán los cambios.');
      else window.location.reload();
    }
    if (confirmClose) setOpenModalDocLink(false);
  };

  const [openModalEvi, setOpenModalEvi] = useState(false);
  const handleOpenModalEvi = () => {
    setOpenModalEvi(true);
  };
  const handleCloseModalEvi = (imAdd) => {
    let confirmClose = true;
    if ((dbstate === 'En curso' || (dbstate === 'Cerrado' && UserService.adminOnly()))) {
      if (!imAdd) confirmClose = window.confirm('¿Seguro que quieres cerrar? No se guardarán los cambios.');
      else window.location.reload();
    }
    if (confirmClose) setOpenModalEvi(false);
  };

  return (
    <Grid container spacing={2} size={12}>
      <Modal
        id="popupInd"
        open={openModalInd}
        onClose={() => { handleCloseModalInd(false) }}
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
      >
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 1000,                        //////////////////////////////// CAMBIAAAAAAAAAAAAAAAAAAAAAAR //////////////////////////////////////////////
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            borderRadius: '10px'
          }}
        >
          <IconButton
            aria-label="close"
            onClick={() => { handleCloseModalInd(false) }}
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
            }}
          >
            <CloseIcon />
          </IconButton>
          <LoadIndInstance handleCloseModal={handleCloseModalInd} selectedIndGroup={selectedIndGroup} dbstate={dbstate} />
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
            <Button
              onClick={() => { handleCloseModalInd(false) }}
              variant="outlined"
            >
              Cerrar
            </Button>
          </Box>
        </Box>
      </Modal>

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
            borderRadius: '10px'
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
            borderRadius: '10px'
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
            borderRadius: '10px'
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
          {process.coding} {process.process_name}
        </Typography>
        <Box display="flex" flexDirection="column" alignItems="center">

          <ToggleButtonGroup
            color="primary"
            value={instance}
            exclusive
            onChange={handleInstance}
            aria-label="list of instances"
            sx={{
              width: '100%',
              display: 'flex',
              '& .MuiToggleButtonGroup-grouped': {
                border: 0,
                borderRadius: 0,
                mx: 0,
              },
              '& .MuiToggleButton-root': {
                flex: 1,
                textTransform: 'none',
                border: 0,
                borderRadius: 0,
              },
              '& .MuiToggleButton-root.Mui-selected': {
                bgcolor: 'transparent',
                color: 'primary.main',
                borderBottom: 2,
                borderColor: 'primary.main',
              },
              '& .MuiToggleButton-root:hover': {
                bgcolor: 'action.hover',
              },
            }}
          >
            <ToggleButton value="doc" aria-label="doc instances">Documentos de Referencia</ToggleButton>
            <ToggleButton value="evi" aria-label="evi instances">Evidencias</ToggleButton>
            <ToggleButton value="ind" aria-label="ind instances">Indicadores</ToggleButton>
          </ToggleButtonGroup>
        </Box>
      </Grid>

      <Grid size={80}>
        <Box
          sx={{
            border: '2px solid #1976d2',
            borderRadius: '8px',
            padding: '12px',
            fontWeight: 'bold',
            width: '100%'
          }}
        >
          {(() => {
            if (instance === 'doc') {
              const total = Documents.filter(doc => !doc.linked).length || 0;
              const updated = Documents.filter(doc => doc.valid && !doc.linked).length || 0;
              const percent = total === 0 ? 0 : Math.round((updated / total) * 100);
              return (
                <>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="overline">Documentos de Referencia actualizados</Typography>
                    <Typography variant="overline">{`${percent}% (${updated}/${total})`}</Typography>
                  </Box>
                  <LinearProgress variant="determinate" value={percent} sx={{ height: 10, borderRadius: 5 }} />
                </>
              );
            } else if (instance === 'evi') {
              const total = Evidences.length || 0;
              const updated = Evidences.filter(evi => evi.valid).length || 0;
              const percent = total === 0 ? 0 : Math.round((updated / total) * 100);
              return (
                <>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="overline">Evidencias actualizadas</Typography>
                    <Typography variant="overline">{`${percent}% (${updated}/${total})`}</Typography>
                  </Box>
                  <LinearProgress variant="determinate" value={percent} sx={{ height: 10, borderRadius: 5 }} />
                </>
              );
            } else {
              const total = Indicators.reduce((total, group) => total + (group.indicators ? group.indicators.length : 0), 0) || 0;
              const updated = Indicators.reduce((count, group) => count + (group.indicators ? group.indicators.filter(ind => ind.valid).length : 0), 0) || 0;
              const percent = total === 0 ? 0 : Math.round((updated / total) * 100);
              return (
                <>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="overline">Indicadores Totales actualizados</Typography>
                    <Typography variant="overline">{`${percent}% (${updated}/${total})`}</Typography>
                  </Box>
                  <LinearProgress variant="determinate" value={percent} sx={{ height: 10, borderRadius: 5 }} />
                </>
              );
            }
          })()}
        </Box>
      </Grid>



      <Grid size={80}>
        <Typography variant="h6" gutterBottom>{`${instance === 'doc' ? 'Documentos de Referencia' : instance === 'evi' ? 'Evidencias' : 'Indicadores'}`}</Typography>
        <Search>
          <SearchIconWrapper>
            <SearchIcon />
          </SearchIconWrapper>
          <StyledInputBase
            placeholder={`Buscar ${instance === 'doc' ? 'documento' : instance === 'evi' ? 'evidencia' : 'indicador'}`}
            inputProps={{ 'aria-label': 'buscar' }}
            value={name}
            onChange={handleInputChange} // Manejador único
            fullWidth
          />
        </Search>
      </Grid>

      {instance === 'doc' ? (
        Array.isArray(filteredDocuments) && filteredDocuments.length > 0 ? (
          <Paper sx={{ width: '100%' }}>
            <DataGrid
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
            Documentos no encontrados
          </Typography>
        )
      ) : null}

      {instance === 'doc' ? (
        <>
          <Grid size={80}>
            <Typography variant="h6" gutterBottom>Evidencias Vinculadas</Typography>
            <Search>
              <SearchIconWrapper>
                <SearchIcon />
              </SearchIconWrapper>
              <StyledInputBase
                placeholder="Buscar evidencia vinculada"
                inputProps={{ 'aria-label': 'buscar evidencia vinculada' }}
                value={linkedEviSearch}
                onChange={handleLinkedEviSearchChange}
                fullWidth
              />
            </Search>
          </Grid>

          {Array.isArray(filteredLinkedEvidences) && filteredLinkedEvidences.length > 0 ? (
            <Paper sx={{ width: '100%' }}>
              <DataGrid
                localeText={esES.components.MuiDataGrid.defaultProps.localeText}
                rows={rowsLinkedEviDoc}
                columns={columnsLinkedEviDoc}
                pageSizeOptions={[25, 50, 100]}
                paginationModel={paginationModelDoc}
                onPaginationModelChange={handlePaginationChangeDoc}
              />
            </Paper>
          ) : (
            <Typography variant="body1" gutterBottom>
              Evidencias vinculadas no encontradas
            </Typography>
          )}
        </>
      ) : null}

      {instance === 'evi' ? (
        Array.isArray(filteredEvidences) && filteredEvidences.length > 0 ? (
          <Paper sx={{ width: '100%' }}>
            <DataGrid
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
        )
      ) : null}

      {instance === 'ind' ? (
        Array.isArray(filteredIndicators) && filteredIndicators.length > 0 ? (
          <Paper sx={{ width: '100%' }}>
            <DataGrid
              localeText={esES.components.MuiDataGrid.defaultProps.localeText}
              rows={rowsInd}
              columns={columnsInd}
              pageSizeOptions={[25, 50, 100]}
              paginationModel={paginationModelInd}
              onPaginationModelChange={handlePaginationChangeInd}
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