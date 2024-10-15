import { useState, useEffect } from 'react';
import UnitService from '../service/UnitService';
import ProcessService from '../service/ProcessService';
import DocumentService from '../service/DocumentService';
import EvidenceService from '../service/EvidenceService';
import IndicatorService from '../service/IndicatorService';
import { useNavigate } from 'react-router-dom';

import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import { Typography } from "@mui/material";
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import Stack from '@mui/material/Stack';
import MuiCard from '@mui/material/Card';
import { styled } from '@mui/material/styles';
import FormControl from '@mui/material/FormControl'

//
import * as React from 'react';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
//

import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import AddLinkIcon from '@mui/icons-material/AddLink';
import DoNotDisturbIcon from '@mui/icons-material/DoNotDisturb';
import { IconButton, Modal } from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteForeverOutlinedIcon from '@mui/icons-material/DeleteForeverOutlined';
import AddDoc from './AddDoc';
import AddEvi from './AddEvi';
import AddInd from './AddInd';

import CloseIcon from '@mui/icons-material/Close';
import UpdateDoc from './UpdateDoc';
import UpdateEvi from './UpdateEvi';
import UpdateInd from './UpdateInd';



const SignInContainer = styled(Stack)(({ theme }) => ({
    padding: 20,
    marginTop: '8vh',

    '&::before': {
        content: '""',
        display: 'block',
        position: 'absolute',
        zIndex: -1,
        inset: 0,
        backgroundImage:
            'radial-gradient(ellipse at 50% 50%, hsl(210, 100%, 97%), hsl(0, 0%, 100%))',
        backgroundRepeat: 'no-repeat',
        ...theme.applyStyles('dark', {
            backgroundImage:
                'radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))',
        }),
    },
}));

const Card = styled(MuiCard)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    alignSelf: 'center',
    width: '800px',
    padding: theme.spacing(12),
    gap: theme.spacing(2),
    margin: 'auto',
    [theme.breakpoints.up('sm')]: {
        maxWidth: '800px',
    },
    boxShadow:
        'hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px',
    ...theme.applyStyles('dark', {
        boxShadow:
            'hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px',
    }),
}));

const initialData = {
    category: '',
    process: null,
    type: '',
    coding: '',
    process_name: '',
    unit: null,
    version: '',
    approval_date: null,
    linked_documents: [],
    linked_evidences: [],
}

function AddProcessPage() {
    const navigate = useNavigate();

    const categoryOptions = ['Proceso', 'Subproceso'];
    const typeOptions = ['Estratégico', 'Clave', 'Soporte'];
    const [processData, setProcessData] = useState(initialData);

    const [AllDocuments, setAllDocuments] = useState([]);

    const [executionCount, setExecutionCount] = useState(0);

    const [processes, setProcesses] = useState([]);
    const [units, setUnits] = useState([]);
    const [codingAux, setCodingAux] = useState('');

    const [noDocumentsMessage, setNoDocumentsMessage] = useState(false);
    const [noDocumentsDisabled, setNoDocumentsDisabled] = useState(false);
    const [documents, setDocuments] = useState([]);
    const noDocumentsMessageText = processData.category === 'Subproceso'
        ? 'Este subproceso no tiene documentos de referencia asociados.'
        : 'Este proceso no tiene documentos de referencia asociados.';

    const [noEvidencesMessage, setNoEvidencesMessage] = useState(false);
    const [noEvidencesDisabled, setNoEvidencesDisabled] = useState(false);
    const [evidences, setEvidences] = useState([]);
    const noEvidencesMessageText = processData.category === 'Subproceso'
        ? 'Este subproceso no tiene evidencias asociados.'
        : 'Este proceso no tiene evidencias asociados.';

    const [noIndicatorsMessage, setNoIndicatorsMessage] = useState(false);
    const [noIndicatorsDisabled, setNoIndicatorsDisabled] = useState(false);
    const [indicators, setIndicators] = useState([]);
    const noIndicatorsMessageText = processData.category === 'Subproceso'
        ? 'Este subproceso no tiene indicadores asociados.'
        : 'Este proceso no tiene indicadores asociados.';

    const [openModal, setOpenModal] = useState(false);

    const handleOpenModal = () => {
        setOpenModal(true);
    };

    const handleCloseModal = () => {
        setOpenModal(false);
    };

    const [openModalEditDoc, setOpenModalEditDoc] = useState(false);
    const [docCoding, setDocCoding] = useState('');

    const handleOpenModalEditDoc = (coding) => {
        setDocCoding(coding);
        setOpenModalEditDoc(true);
    };

    const handleCloseModalEditDoc = () => {
        setOpenModalEditDoc(false);
    };

    const [openModalEvi, setOpenModalEvi] = useState(false);

    const handleOpenModalEvi = () => {
        setOpenModalEvi(true);
    };

    const handleCloseModalEvi = () => {
        setOpenModalEvi(false);
    };

    const [openModalEditEvi, setOpenModalEditEvi] = useState(false);
    const [evidCoding, setEvidCoding] = useState('');

    const handleOpenModalEditEvi = (coding) => {
        setEvidCoding(coding);
        setOpenModalEditEvi(true);
    };

    const handleCloseModalEditEvi = () => {
        setOpenModalEditEvi(false);
    };

    const [openModalInd, setOpenModalInd] = useState(false);

    const handleOpenModalInd = () => {
        setOpenModalInd(true);
    };

    const handleCloseModalInd = () => {
        setOpenModalInd(false);
    };

    const [openModalEditInd, setOpenModalEditInd] = useState(false);
    const [indCoding, setIndCoding] = useState('');

    const handleOpenModalEditInd = (coding) => {
        setIndCoding(coding);
        setOpenModalEditInd(true);
    };

    const handleCloseModalEditInd = () => {
        setOpenModalEditInd(false);
    };

    // Manejar cambios en los campos del formulario
    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setProcessData((prevProcessData) => ({ ...prevProcessData, [id]: value }));
    };
    const handleCategoryChange = (_event, newValue) => {
        setProcessData(initialData);
        setCodingAux('');
        setProcessData((prevProcessData) => ({
            ...prevProcessData,
            category: newValue || ''
        }));

    };
    const handleTypeChange = (_event, newValue) => {
        setProcessData((prevProcessData) => ({
            ...prevProcessData,
            type: newValue || ''
        }));
    };
    const handleprocessChange = (_event, newValue) => {
        setProcessData((prevProcessData) => ({
            ...prevProcessData,
            process: newValue
        }));
        // Hereda el tipo del padre
        setProcessData((prevProcessData) => ({
            ...prevProcessData,
            type: newValue.type || ''
        }));
        // Hereda los documentos del padre
        setProcessData((prevProcessData) => ({
            ...prevProcessData,
            linked_documents: (newValue.linked_documents || []).map((doc) => ({
                ...doc,
                isParentDocument: true, // Añade el flag para indicar que es un documento del padre
            }))
        }));
        setProcessData((prevProcessData) => ({
            ...prevProcessData,
            linked_evidences: (newValue.linked_evidences || []).map((evi) => ({
                ...evi,
                isParentLinkedEvidence: true,
            }))
        }));
        setProcessData((prevProcessData) => ({
            ...prevProcessData,
            linked_documents: (AllDocuments.filter((doc) => doc.process.id === newValue.id) || []).map((doc) => ({
                ...doc,
                isParentDocument: true,
            }))
        }));
    };
    const handleResponsibleChange = (_event, newValue) => {
        setProcessData((prevProcessData) => ({
            ...prevProcessData,
            unit: newValue
        }));
    };
    const handleDateChange = (newValue) => {
        setProcessData((prevData) => ({
            ...prevData,
            approval_date: newValue, // Almacena el valor tal como lo selecciona el usuario
        }));
    };

    const handleCodingChange = (e) => {
        const value = e.target.value.replace(/[^0-9]/g, ''); // Filtrar caracteres no numéricos

        setCodingAux(value); // Actualizar codingAux con el valor limpio

        // Si el campo está vacío, actualizar processData con coding como una cadena vacía
        if (value === '') {
            setProcessData((prevProcessData) => ({
                ...prevProcessData,
                coding: ''
            }));
        }
    };

    const addDocumentToProcess = (newDocument) => {
        setNoDocumentsMessage(false);
        setNoDocumentsDisabled(true);
        setDocuments((prevDocuments) => [...prevDocuments, newDocument]);
    };
    const handleNoDocuments = () => {
        // Mostrar el mensaje al hacer clic en el botón
        setNoDocumentsMessage(true);
        setNoDocumentsDisabled(true);
    };
    const updateDocumentToProcess = (updatedDocument) => {
        console.log('Updated document:', updatedDocument);
        setDocuments((prevDocuments) =>
            prevDocuments.map((doc) =>
                doc.coding === updatedDocument.coding ? updatedDocument : doc
            )
        );
    };

    const addEvidenceToProcess = (newEvidence) => {
        setNoEvidencesMessage(false);
        setNoEvidencesDisabled(true);
        setEvidences((prevEvidences) => [...prevEvidences, newEvidence]);
    };
    const handleNoEvidences = () => {
        setNoEvidencesMessage(true);
        setNoEvidencesDisabled(true);
    };
    const updateEvidenceToProcess = (updatedEvidence) => {
        console.log('Updated evidence:', updatedEvidence);
        setEvidences((prevEvidences) =>
            prevEvidences.map((evid) =>
                evid.coding === updatedEvidence.coding ? updatedEvidence : evid
            )
        );
    };

    const addIndicatorToProcess = (newIndicator) => {
        setNoIndicatorsMessage(false);
        setNoIndicatorsDisabled(true);
        setIndicators((prevIndicators) => [...prevIndicators, newIndicator]);
        console.log('Indicators:', newIndicator);
    };
    const handleNoIndicators = () => {
        setNoIndicatorsMessage(true);
        setNoIndicatorsDisabled(true);
    };
    const updateIndicatorToProcess = (updatedIndicator) => {
        console.log('Updated indicator:', updatedIndicator);
        setIndicators((prevIndicators) =>
            prevIndicators.map((ind) =>
                ind.coding === updatedIndicator.coding ? updatedIndicator : ind
            )
        );
    };

    const fetchProcesses = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await ProcessService.getAllProcesses(token);
            setProcesses(response.processList);
        } catch (error) {
            console.error('Error fetching process:', error);
        }
    };
    const fetchUnits = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await UnitService.getAllUnits(token);
            setUnits(response.unitList);
        } catch (error) {
            console.error('Error fetching unit:', error);
        }
    };
    const fetchDocuments = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await DocumentService.getAllDocuments(token);
            setAllDocuments(response.documentList);
        } catch (error) {
            console.error('Error fetching document:', error);
        }
    };

    useEffect(() => {
        fetchProcesses();
        fetchUnits();
        fetchDocuments();
    }, []);

    useEffect(() => {
        if (executionCount < 16) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormCategory();
    }, [processData.category]);
    useEffect(() => {
        if (executionCount < 16) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormprocess();
    }, [processData.process]);
    useEffect(() => {
        if (executionCount < 16) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormType();
    }, [processData.type]);
    useEffect(() => {
        if (executionCount < 16) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormCoding();
    }, [codingAux]);
    useEffect(() => {
        if (executionCount < 16) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormName();
    }, [processData.process_name]);
    useEffect(() => {
        if (executionCount < 16) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormUnit();
    }, [processData.unit]);
    useEffect(() => {
        if (executionCount < 16) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormVersion();
    }, [processData.version]);
    useEffect(() => {
        if (executionCount < 16) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormDate();
    }, [processData.approval_date]);

    const validateFormCategory = () => {
        let errorText = '';
        if (!processData.category.trim()) {
            errorText += 'Es obligatorio seleccionar una categoría.';
            setCategoryError(true)
        } else { setCategoryError(false) }
        setCategoryErrorMessage(errorText)
        setEnableCa(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormprocess = () => {
        let errorText = '';
        if (!processes) {
            errorText += 'No existen procesos, debe existir un proceso para tener subprocesos.';
            setProcessesError(true)
        } else if (!processData.process) {
            errorText += 'Es obligatorio indicar un proceso responsable.';
            setProcessesError(true)
        } else { setProcessesError(false) }
        setProcessesErrorMessage(errorText)
        setEnableF(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormType = () => {
        let errorText = '';
        if (!processData.type.trim()) {
            errorText += 'Es obligatorio seleccionar un tipo de proceso.';
            setTypeError(true)
        } else { setTypeError(false) }
        setTypeErrorMessage(errorText)
        setEnableT(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormCoding = () => {
        let errorText = '';
        if (!codingAux.trim()) {
            errorText += 'Es obligatorio indicar un codigo.';
            setCodingError(true)
        } else {
            setCodingError(false)
            //setProcessData((prevProcessData) => ({ ...prevProcessData, coding: (getCodingPrefix() + codingAux) }));
            setProcessData((prevProcessData) => ({ ...prevProcessData, coding: (getCodingPrefix() + codingAux.padStart(3, '0')) }));
        }
        setCodingErrorMessage(errorText)
        setEnableCo(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormName = () => {
        let errorText = '';
        if (!processData.process_name.trim()) {
            errorText += 'Es obligatorio indicar un nombre.';
            setNameError(true)
        } else { setNameError(false) }
        setNameErrorMessage(errorText)
        setEnableN(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormUnit = () => {
        let errorText = '';
        if (!processData.unit) {
            errorText += 'Es obligatorio indicar una unidad responsable.';
            setUnitsError(true)
        } else { setUnitsError(false) }
        setUnitsErrorMessage(errorText)
        setEnableU(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormVersion = () => {
        let errorText = '';
        if (!processData.version.trim()) {
            errorText += 'Es obligatorio indicar una version.';
            setVersionError(true)
        } else { setVersionError(false) }
        setVersionErrorMessage(errorText)
        setEnableV(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormDate = () => {
        let errorText = '';
        if (!processData.approval_date) {
            errorText += 'Es obligatorio indicar una fecha.';
            setDateError(true)
        } else { setDateError(false) }
        setDateErrorMessage(errorText)
        setEnableD(!errorText); // Habilita el botón si no hay mensajes de error
    };

    const getCodingPrefix = () => {
        if (processData.category === 'Proceso') {
            switch (processData.type) {
                case 'Estratégico':
                    return 'PR/ES/';
                case 'Clave':
                    return 'PR/CL/';
                case 'Soporte':
                    return 'PR/SO/';
                default:
                    return '';
            }
        } else if (processData.category === 'Subproceso' && enableF && processData.process) {
            return 'SB' + processData.process.coding + '-';
        }
        return '';
    };

    const deleteDocument = async (coding) => {
        const confirmDelete = window.confirm('¿Seguro que quieres borrar el documento?');
        if (confirmDelete) {
            const updatedDocuments = documents.filter(document => document.coding !== coding);
            setDocuments(updatedDocuments);
            if (updatedDocuments.length === 0) {
                setNoDocumentsDisabled(false);
            }
        }
    };
    const deleteEvidence = (coding) => {
        const confirmDelete = window.confirm('¿Seguro que quieres borrar la evidencia?');
        if (confirmDelete) {
            const updatedEvidences = evidences.filter(evidence => evidence.coding !== coding);
            setEvidences(updatedEvidences);
            if (updatedEvidences.length === 0) {
                setNoEvidencesDisabled(false);
            }
        }
    };
    const deleteIndicator = (coding) => {
        const confirmDelete = window.confirm('¿Seguro que quieres borrar el indicador?');
        if (confirmDelete) {
            const updatedIndicators = indicators.filter(indicator => indicator.coding !== coding);
            setIndicators(updatedIndicators);
            if (updatedIndicators.length === 0) {
                setNoIndicatorsDisabled(false);
            }
        };
    }

    const deleteLinkedDocument = async (documentId) => {
        const confirmDelete = window.confirm('¿Seguro que quieres desasociar este documento?');
        if (confirmDelete) {
            const updatedDocuments = processData.linked_documents.filter(document => document.id !== documentId);
            setProcessData((prevProcessData) => ({
                ...prevProcessData,
                linked_documents: updatedDocuments
            }));
            if (updatedDocuments.length === 0) {
                setNoDocumentsDisabled(false);
            }
        }
    };

    const deleteLinkedEvidence = async (evidenceId) => {
        const confirmDelete = window.confirm('¿Seguro que quieres desasocioar esta evidencia?');
        if (confirmDelete) {
            const updatedEvidences = processData.linked_evidences.filter(evidence => evidence.id !== evidenceId);
            setProcessData((prevProcessData) => ({
                ...prevProcessData,
                linked_evidences: updatedEvidences
            }));
            if (updatedEvidences.length === 0) {
                setNoDocumentsDisabled(false);
            }
        }
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            console.log("Data sended:", processData);
            // Call the register method from UserService
            const token = localStorage.getItem('token');
            const res = await ProcessService.addProcess(processData, token);
            console.log(res);

            if (res.error) {
                setErrorMessage(res.error);
            } else {
                // Limpiar errores previos si todo va bien
                setErrorMessage('');

                for (const document of documents) {
                    const docData = {
                        ...document,
                        process: res.process
                    };
                    try {
                        const documentRes = await DocumentService.addDocument(docData, token);
                        console.log('Documento añadido:', documentRes);
                    } catch (error) {
                        console.error('Error al añadir el documento:', error);
                        setErrorMessage('Error al añadir el documento');
                    }
                }

                for (const evidence of evidences) {
                    const eviData = {
                        ...evidence,
                        process: res.process
                    };

                    try {
                        const evidenceRes = await EvidenceService.addEvidence(eviData, token);
                        console.log('Evidencia añadida:', evidenceRes);
                    } catch (error) {
                        console.error('Error al añadir la evidencia:', error);
                        setErrorMessage('Error al añadir la evidencia');
                    }
                }

                for (const indicator of indicators) {
                    const indData = {
                        ...indicator,
                        process: res.process
                    };

                    try {
                        const indicatorRes = await IndicatorService.addIndicator(indData, token);
                        console.log('Indicador añadida:', indicatorRes);
                    } catch (error) {
                        console.error('Error al añadir el indicador:', error);
                        setErrorMessage('Error al añadir el indicador');
                    }
                }

                setProcessData(initialData);
                setCodingAux('');
                navigate('/admin/process-management');
            }
        } catch (error) {
            setErrorMessage('Error al registrar el usuario');
            console.error(error);
        }
    };

    const [categoryError, setCategoryError] = React.useState(false);
    const [categoryErrorMessage, setCategoryErrorMessage] = React.useState('');
    const [processesError, setProcessesError] = React.useState(false);
    const [processesErrorMessage, setProcessesErrorMessage] = React.useState('');
    const [typeError, setTypeError] = React.useState(false);
    const [typeErrorMessage, setTypeErrorMessage] = React.useState('');
    const [codingError, setCodingError] = React.useState(false);
    const [codingErrorMessage, setCodingErrorMessage] = React.useState('');
    const [nameError, setNameError] = React.useState(false);
    const [nameErrorMessage, setNameErrorMessage] = React.useState('');
    const [unitsError, setUnitsError] = React.useState(false);
    const [unitsErrorMessage, setUnitsErrorMessage] = React.useState('');
    const [versionError, setVersionError] = React.useState(false);
    const [versionErrorMessage, setVersionErrorMessage] = React.useState('');
    const [dateError, setDateError] = React.useState(false);
    const [dateErrorMessage, setDateErrorMessage] = React.useState('');

    const [errorMessage, setErrorMessage] = useState('');

    const [enableCa, setEnableCa] = useState(false);
    const [enableF, setEnableF] = useState(true);
    const [enableT, setEnableT] = useState(false);
    const [enableCo, setEnableCo] = useState(false);
    const [enableN, setEnableN] = useState(false);
    const [enableU, setEnableU] = useState(false);
    const [enableV, setEnableV] = useState(false);
    const [enableD, setEnableD] = useState(false);

    return (
        <div className="auth-container">
            <Modal
                id="popupAddDoc"
                open={openModal}
                onClose={handleCloseModal}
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
                        onClick={handleCloseModal}
                        sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                        }}
                    >
                        <CloseIcon />
                    </IconButton>
                    <AddDoc processCoding={processData.coding} handleCloseModal={handleCloseModal} addDocumentToProcess={addDocumentToProcess} documents={documents} />
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                        <Button
                            onClick={handleCloseModal}
                            variant="outlined"
                        >
                            Cerrar
                        </Button>
                    </Box>
                </Box>
            </Modal>
            <Modal
                id="popupUpdateDoc"
                open={openModalEditDoc}
                onClose={handleCloseModalEditDoc}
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
                        onClick={handleCloseModalEditDoc}
                        sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                        }}
                    >
                        <CloseIcon />
                    </IconButton>
                    <UpdateDoc docCoding={docCoding} handleCloseModal={handleCloseModalEditDoc} updateDocumentToProcess={updateDocumentToProcess} documents={documents} />
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                        <Button
                            onClick={handleCloseModalEditDoc}
                            variant="outlined"
                        >
                            Cerrar
                        </Button>
                    </Box>
                </Box>
            </Modal>
            <Modal
                id="popupAddEvi"
                open={openModalEvi}
                onClose={handleCloseModalEvi}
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
                        onClick={handleCloseModalEvi}
                        sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                        }}
                    >
                        <CloseIcon />
                    </IconButton>
                    <AddEvi processCoding={processData.coding} handleCloseModal={handleCloseModalEvi} addEvidenceToProcess={addEvidenceToProcess} evidences={evidences} />
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                        <Button
                            onClick={handleCloseModalEvi}
                            variant="outlined"
                        >
                            Cerrar
                        </Button>
                    </Box>
                </Box>
            </Modal>
            <Modal
                id="popupUpdateEvi"
                open={openModalEditEvi}
                onClose={handleCloseModalEditEvi}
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
                        onClick={handleCloseModalEditEvi}
                        sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                        }}
                    >
                        <CloseIcon />
                    </IconButton>
                    <UpdateEvi evidCoding={evidCoding} handleCloseModal={handleCloseModalEditEvi} updateEvidenceToProcess={updateEvidenceToProcess} evidences={evidences} />
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                        <Button
                            onClick={handleCloseModalEditEvi}
                            variant="outlined"
                        >
                            Cerrar
                        </Button>
                    </Box>
                </Box>
            </Modal>
            <Modal
                id="popupAddInd"
                open={openModalInd}
                onClose={handleCloseModalInd}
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
                        onClick={handleCloseModalInd}
                        sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                        }}
                    >
                        <CloseIcon />
                    </IconButton>
                    <AddInd processCoding={processData.coding} handleCloseModal={handleCloseModalInd} addIndicatorToProcess={addIndicatorToProcess} indicators={indicators} />
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                        <Button
                            onClick={handleCloseModalInd}
                            variant="outlined"
                        >
                            Cerrar
                        </Button>
                    </Box>
                </Box>
            </Modal>
            <Modal
                id="popupUpdateInd"
                open={openModalEditInd}
                onClose={handleCloseModalEditInd}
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
                        onClick={handleCloseModalEditInd}
                        sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                        }}
                    >
                        <CloseIcon />
                    </IconButton>
                    <UpdateInd indCoding={indCoding} handleCloseModal={handleCloseModalEditInd} updateIndicatorToProcess={updateIndicatorToProcess} indicators={indicators} />
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                        <Button
                            onClick={handleCloseModalEditInd}
                            variant="outlined"
                        >
                            Cerrar
                        </Button>
                    </Box>
                </Box>
            </Modal>
            <CssBaseline enableColorScheme />
            <SignInContainer direction="column" justifyContent="space-between">
                <Card variant="outlined">
                    <Typography
                        component="h1"
                        variant="h4"
                        textAlign="center"
                        sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
                    >
                        Añadir un proceso del SAIC
                    </Typography>
                    <Box
                        component="form"
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            width: '100%',
                            gap: 2,
                        }}
                    >
                        <FormControl>
                            <Autocomplete
                                options={categoryOptions}
                                renderInput={(params) => <TextField
                                    error={categoryError}
                                    helperText={categoryErrorMessage}
                                    required
                                    {...params}
                                    id="category"
                                    name="category"
                                    label="Categoría"
                                    color={categoryError ? 'error' : 'primary'} />}
                                fullWidth

                                value={processData.category}
                                onChange={handleCategoryChange}
                            />
                        </FormControl>
                        {processData.category === 'Subproceso' && (
                            <FormControl>
                                <Autocomplete
                                    options={processes ? processes.filter(process => !process.is_subprocess) : []}
                                    getOptionLabel={(option) => option.process_name || 'Vacio'}     // modificar el option.username por el .process?name correspondiente
                                    renderInput={(params) => <TextField
                                        error={processesError}
                                        helperText={processesErrorMessage}
                                        required
                                        {...params}
                                        id="process"
                                        name="process"
                                        label="Proceso padre"
                                        color={processesError ? 'error' : 'primary'} />}
                                    fullWidth
                                    disableClearable
                                    value={processData.process}
                                    onChange={handleprocessChange}
                                    disabled={!processes}
                                />
                            </FormControl>
                        )}
                        <FormControl>
                            <Autocomplete
                                options={typeOptions}
                                renderInput={(params) => <TextField
                                    error={typeError}
                                    helperText={typeErrorMessage}
                                    required
                                    {...params}
                                    id="type"
                                    name="type"
                                    label="Tipo de proceso"
                                    color={typeError ? 'error' : 'primary'} />}
                                fullWidth

                                disabled={!(processData.category === 'Proceso')}
                                value={processData.type}
                                onChange={handleTypeChange}
                            />
                        </FormControl>
                        <FormControl fullWidth>
                            {/* Renderización condicional para Typography basado en enableT y categoría */}
                            <Box display="flex" alignItems="center">
                                {enableT && (
                                    <Typography
                                        style={{ marginRight: '8px' }} // Espacio entre Typography y TextField
                                    >
                                        {getCodingPrefix()}
                                    </Typography>
                                )}
                                <TextField
                                    error={codingError}
                                    helperText={codingErrorMessage}
                                    required
                                    id="coding"
                                    name="coding"
                                    label="Codificación"
                                    type="text"
                                    color={codingError ? 'error' : 'primary'}
                                    value={codingAux}
                                    onChange={handleCodingChange}
                                    slotProps={{
                                        htmlInput: {
                                            maxLength: 3,           // Limita a 3 caracteres
                                            pattern: '[0-9]*'      // Solo permite números
                                        }
                                    }}
                                    disabled={!enableT}
                                />

                            </Box>
                        </FormControl>
                        <FormControl>
                            <TextField
                                error={nameError}
                                helperText={nameErrorMessage}
                                required
                                fullWidth
                                id="process_name"
                                name="process_name"
                                label="Nombre del proceso"
                                variant="outlined"
                                color={nameError ? 'error' : 'primary'}

                                value={processData.process_name}
                                onChange={handleInputChange}
                            />
                        </FormControl>
                        <FormControl>
                            <Autocomplete
                                options={units || []}
                                getOptionLabel={(option) => option.unit_name || 'Vacio'}     // modificar el option.username por el .process?name correspondiente
                                renderInput={(params) => <TextField
                                    error={unitsError}
                                    helperText={unitsErrorMessage}
                                    required
                                    {...params}
                                    id="unit"
                                    name="unit"
                                    label="Unidad resonsable"
                                    color={unitsError ? 'error' : 'primary'} />}
                                fullWidth

                                value={processData.unit}
                                onChange={handleResponsibleChange}
                            />
                        </FormControl>
                        <FormControl>
                            <TextField
                                error={versionError}
                                helperText={versionErrorMessage}
                                required
                                fullWidth
                                id="version"
                                name="version"
                                label="Versión"
                                variant="outlined"
                                color={versionError ? 'error' : 'primary'}

                                value={processData.version}

                                onChange={(e) => { setProcessData({ ...processData, version: e.target.value.replace(/[^0-9.]/g, '') }) }}
                                slotProps={{
                                    htmlInput: {
                                        pattern: '[0-9.]*'     // Solo permite números y puntos
                                    }
                                }}
                            />
                        </FormControl>
                        <FormControl>
                            <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="es"> {/* Cambia el idioma al español */}
                                <DatePicker
                                    label="Fecha de aprobación"

                                    format="DD/MM/YYYY" // Cambia el formato de visualización a DD/MM/YYYY
                                    slotProps={{
                                        textField: {
                                            required: true,             // Campo requerido
                                            error: dateError,           // Indica si hay un error
                                            helperText: dateErrorMessage, // Mensaje de error
                                            id: "approval_date",        // ID del campo de texto
                                            name: "approval_date",      // Nombre del campo de texto
                                            color: dateError ? 'error' : 'primary', // Cambia el color según haya error o no
                                        },
                                    }}

                                    value={processData.approval_date}
                                    onChange={handleDateChange}
                                />
                            </LocalizationProvider>
                        </FormControl>

                        <Stack direction="row">
                            <Typography variant="body1" style={{ color: 'red', marginRight: '5px' }}>
                                *
                            </Typography>
                            <Typography variant="body1" style={{ marginRight: '10px' }}>
                                Documentos de referencia :
                            </Typography>

                        </Stack>
                        {Array.isArray(documents) && documents.length > 0 ? (
                            <>
                                {documents.map((document, index) => (
                                    <Box display="flex" alignItems="center" justifyContent="space-between">
                                        <Stack direction="row" spacing={2}>
                                            <AddCircleOutlineIcon style={{ backgroundColor: '#b0b0b0', color: 'white', borderRadius: '50%' }} />

                                            <Typography variant="body1" key={index}>{document.document_name}</Typography>
                                        </Stack>
                                        <Stack direction="row" spacing={2}>
                                            <IconButton
                                                onClick={() => handleOpenModalEditDoc(document.coding)}
                                                //onClick={() => updateDocument(document.coding)}
                                                style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                                            >
                                                <EditOutlinedIcon />
                                            </IconButton>

                                            <IconButton
                                                onClick={() => deleteDocument(document.coding)}
                                                style={{ backgroundColor: '#d32f2f', color: 'white', borderRadius: '50%' }}
                                            >
                                                <DeleteForeverOutlinedIcon />
                                            </IconButton>
                                        </Stack>
                                    </Box>

                                ))}
                            </>
                        ) : (
                            <></>
                        )}

                        {Array.isArray(processData.linked_documents) && processData.linked_documents.length > 0 ? (
                            <>
                                {processData.linked_documents.map((document, index) => (
                                    <Box display="flex" alignItems="center" justifyContent="space-between">
                                        <Stack direction="row" spacing={2}>
                                            <AddLinkIcon style={{ backgroundColor: '#b0b0b0', color: 'white', borderRadius: '50%' }} />

                                            <Typography variant="body1" key={index}>{document.document_name}</Typography>
                                        </Stack>
                                        <Stack direction="row" spacing={2}>
                                            <IconButton
                                                onClick={() => deleteLinkedDocument(document.id)}
                                                disabled={document.isParentDocument}
                                                style={{ backgroundColor: document.isParentDocument ? '#d3d3d3' : '#d32f2f', color: 'white', borderRadius: '50%' }}
                                            >
                                                <DeleteForeverOutlinedIcon />
                                            </IconButton>
                                        </Stack>
                                    </Box>

                                ))}
                            </>
                        ) : (
                            <></>
                        )}

                        {Array.isArray(processData.linked_evidences) && processData.linked_evidences.length > 0 ? (
                            <>
                                {processData.linked_evidences.map((evidence, index) => (
                                    <Box display="flex" alignItems="center" justifyContent="space-between">
                                        <Stack direction="row" spacing={2}>
                                            <AddLinkIcon style={{ backgroundColor: '#b0b0b0', color: 'white', borderRadius: '50%' }} />

                                            <Typography variant="body1" key={index}>{evidence.evidence_name}</Typography>
                                        </Stack>
                                        <Stack direction="row" spacing={2}>
                                            <IconButton
                                                onClick={() => deleteLinkedEvidence(evidence.id)}
                                                disabled={evidence.isParentLinkedEvidence}
                                                style={{ backgroundColor: evidence.isParentLinkedEvidence ? '#d3d3d3' : '#d32f2f', color: 'white', borderRadius: '50%' }}
                                            >
                                                <DeleteForeverOutlinedIcon />
                                            </IconButton>
                                        </Stack>
                                    </Box>

                                ))}
                            </>
                        ) : (
                            <></>
                        )}

                        {noDocumentsMessage && (
                            <Typography variant="body1">
                                {noDocumentsMessageText}
                            </Typography>
                        )}

                        <Stack direction="row" spacing={2}>
                            <IconButton
                                onClick={handleOpenModal}
                                disabled={processData.coding === ''}
                                style={{ backgroundColor: (processData.coding === '') ? '#d3d3d3' : '#1976d2', color: 'white', borderRadius: '50%' }}
                            >
                                <AddCircleOutlineIcon />
                            </IconButton>
                            <IconButton
                            
                                style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                            >
                                <AddLinkIcon />
                            </IconButton>

                            <IconButton
                                onClick={handleNoDocuments}
                                disabled={noDocumentsDisabled}
                                style={{
                                    backgroundColor: noDocumentsDisabled ? '#d3d3d3' : '#1976d2', // Fondo azul si está habilitado, gris si está deshabilitado
                                    color: 'white',
                                    borderRadius: '50%',
                                }}
                            >
                                <DoNotDisturbIcon />
                            </IconButton>
                        </Stack>

                        <Stack direction="row">
                            <Typography variant="body1" style={{ color: 'red', marginRight: '5px' }}>
                                *
                            </Typography>
                            <Typography variant="body1" style={{ marginRight: '10px' }}>
                                Evidencias :
                            </Typography>

                        </Stack>
                        {Array.isArray(evidences) && evidences.length > 0 ? (
                            <>
                                {evidences.map((evidence, index) => (
                                    <Box display="flex" alignItems="center" justifyContent="space-between">
                                        <Stack direction="row" spacing={2}>
                                            <AddCircleOutlineIcon style={{ backgroundColor: '#b0b0b0', color: 'white', borderRadius: '50%' }} />

                                            <Typography variant="body1" key={index}>{evidence.evidence_name}</Typography>
                                        </Stack>
                                        <Stack direction="row" spacing={2}>
                                            <IconButton
                                                onClick={() => handleOpenModalEditEvi(evidence.coding)}
                                                style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                                            >
                                                <EditOutlinedIcon />
                                            </IconButton>

                                            <IconButton
                                                onClick={() => deleteEvidence(evidence.coding)}
                                                style={{ backgroundColor: '#d32f2f', color: 'white', borderRadius: '50%' }}
                                            >
                                                <DeleteForeverOutlinedIcon />
                                            </IconButton>
                                        </Stack>
                                    </Box>

                                ))}
                            </>
                        ) : (
                            <></>
                        )}

                        {noEvidencesMessage && (
                            <Typography variant="body1">
                                {noEvidencesMessageText}
                            </Typography>
                        )}

                        <Stack direction="row" spacing={2}>
                            <IconButton
                                onClick={handleOpenModalEvi}
                                disabled={processData.coding === ''}
                                style={{ backgroundColor: (processData.coding === '') ? '#d3d3d3' : '#1976d2', color: 'white', borderRadius: '50%' }}
                            >
                                <AddCircleOutlineIcon />
                            </IconButton>

                            <IconButton
                                onClick={handleNoEvidences}
                                disabled={noEvidencesDisabled}
                                style={{
                                    backgroundColor: noEvidencesDisabled ? '#d3d3d3' : '#1976d2',
                                    color: 'white',
                                    borderRadius: '50%',
                                }}
                            >
                                <DoNotDisturbIcon />
                            </IconButton>
                        </Stack>

                        <Stack direction="row">
                            <Typography variant="body1" style={{ color: 'red', marginRight: '5px' }}>
                                *
                            </Typography>
                            <Typography variant="body1" style={{ marginRight: '10px' }}>
                                Indicadores:
                            </Typography>
                        </Stack>
                        {Array.isArray(indicators) && indicators.length > 0 ? (
                            <>
                                {indicators.map((indicator, index) => (
                                    <Box display="flex" alignItems="center" justifyContent="space-between" key={index}>
                                        <Stack direction="row" spacing={2}>
                                            <AddCircleOutlineIcon style={{ backgroundColor: '#b0b0b0', color: 'white', borderRadius: '50%' }} />
                                            <Typography variant="body1">{indicator.indicator_name}</Typography>
                                        </Stack>
                                        <Stack direction="row" spacing={2}>
                                            <IconButton
                                                onClick={() => handleOpenModalEditInd(indicator.coding)}
                                                style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                                            >
                                                <EditOutlinedIcon />
                                            </IconButton>

                                            <IconButton
                                                onClick={() => deleteIndicator(indicator.coding)}
                                                style={{ backgroundColor: '#d32f2f', color: 'white', borderRadius: '50%' }}
                                            >
                                                <DeleteForeverOutlinedIcon />
                                            </IconButton>
                                        </Stack>
                                    </Box>
                                ))}
                            </>
                        ) : (
                            <></>
                        )}

                        {noIndicatorsMessage && (
                            <Typography variant="body1">
                                {noIndicatorsMessageText}
                            </Typography>
                        )}

                        <Stack direction="row" spacing={2}>
                            <IconButton
                                onClick={handleOpenModalInd}
                                disabled={processData.coding === ''}
                                style={{ backgroundColor: processData.coding === '' ? '#d3d3d3' : '#1976d2', color: 'white', borderRadius: '50%' }}
                            >
                                <AddCircleOutlineIcon />
                            </IconButton>

                            <IconButton
                                onClick={handleNoIndicators}
                                disabled={noIndicatorsDisabled}
                                style={{
                                    backgroundColor: noIndicatorsDisabled ? '#d3d3d3' : '#1976d2',
                                    color: 'white',
                                    borderRadius: '50%',
                                }}
                            >
                                <DoNotDisturbIcon />
                            </IconButton>
                        </Stack>


                        <FormControl>
                            {errorMessage && <Typography color="error">{errorMessage}</Typography>}
                        </FormControl>

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            onClick={handleSubmit}
                            disabled={!enableCo || !enableN || !enableU || !enableV || !enableD} // Botón deshabilitado si el formulario no es válido
                        >
                            Añadir nuevo proceso
                        </Button>
                    </Box>
                </Card>
            </SignInContainer>
        </div>
    );
}

export default AddProcessPage;
import { useState, useEffect } from 'react';
import UnitService from '../service/UnitService';
import ProcessService from '../service/ProcessService';
import DocumentService from '../service/DocumentService';
import EvidenceService from '../service/EvidenceService';
import IndicatorService from '../service/IndicatorService';
import { useNavigate } from 'react-router-dom';

import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import { Typography } from "@mui/material";
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import Stack from '@mui/material/Stack';
import MuiCard from '@mui/material/Card';
import { styled } from '@mui/material/styles';
import FormControl from '@mui/material/FormControl'

//
import * as React from 'react';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
//

import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import AddLinkIcon from '@mui/icons-material/AddLink';
import DoNotDisturbIcon from '@mui/icons-material/DoNotDisturb';
import { IconButton, Modal } from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteForeverOutlinedIcon from '@mui/icons-material/DeleteForeverOutlined';
import AddDoc from './AddDoc';
import AddEvi from './AddEvi';
import AddInd from './AddInd';

import CloseIcon from '@mui/icons-material/Close';
import LinkDocEvi from './LinkDocEvi';



const SignInContainer = styled(Stack)(({ theme }) => ({
    padding: 20,
    marginTop: '8vh',

    '&::before': {
        content: '""',
        display: 'block',
        position: 'absolute',
        zIndex: -1,
        inset: 0,
        backgroundImage:
            'radial-gradient(ellipse at 50% 50%, hsl(210, 100%, 97%), hsl(0, 0%, 100%))',
        backgroundRepeat: 'no-repeat',
        ...theme.applyStyles('dark', {
            backgroundImage:
                'radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))',
        }),
    },
}));

const Card = styled(MuiCard)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    alignSelf: 'center',
    width: '800px',
    padding: theme.spacing(12),
    gap: theme.spacing(2),
    margin: 'auto',
    [theme.breakpoints.up('sm')]: {
        maxWidth: '800px',
    },
    boxShadow:
        'hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px',
    ...theme.applyStyles('dark', {
        boxShadow:
            'hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px',
    }),
}));

const initialData = {
    category: '',
    process: null,
    type: '',
    coding: '',
    process_name: '',
    unit: null,
    version: '',
    approval_date: null,
    linked_documents: [],
    linked_evidences: [],
}

function AddProcessPage() {
    const navigate = useNavigate();

    const categoryOptions = ['Proceso', 'Subproceso'];
    const typeOptions = ['Estratégico', 'Clave', 'Soporte'];
    const [processData, setProcessData] = useState(initialData);

    const [AllDocuments, setAllDocuments] = useState([]);

    const [executionCount, setExecutionCount] = useState(0);

    const [processes, setProcesses] = useState([]);
    const [units, setUnits] = useState([]);
    const [codingAux, setCodingAux] = useState('');

    const [noDocumentsMessage, setNoDocumentsMessage] = useState(false);
    const [noDocumentsDisabled, setNoDocumentsDisabled] = useState(false);
    const [documents, setDocuments] = useState([]);
    const noDocumentsMessageText = processData.category === 'Subproceso'
        ? 'Este subproceso no tiene documentos de referencia asociados.'
        : 'Este proceso no tiene documentos de referencia asociados.';

    const [noEvidencesMessage, setNoEvidencesMessage] = useState(false);
    const [noEvidencesDisabled, setNoEvidencesDisabled] = useState(false);
    const [evidences, setEvidences] = useState([]);
    const noEvidencesMessageText = processData.category === 'Subproceso'
        ? 'Este subproceso no tiene evidencias asociados.'
        : 'Este proceso no tiene evidencias asociados.';

    const [noIndicatorsMessage, setNoIndicatorsMessage] = useState(false);
    const [noIndicatorsDisabled, setNoIndicatorsDisabled] = useState(false);
    const [indicators, setIndicators] = useState([]);
    const noIndicatorsMessageText = processData.category === 'Subproceso'
        ? 'Este subproceso no tiene indicadores asociados.'
        : 'Este proceso no tiene indicadores asociados.';

    const [openModal, setOpenModal] = useState(false);

    const handleOpenModal = () => {
        setOpenModal(true);
    };

    const handleCloseModal = () => {
        setOpenModal(false);
    };

    const [openModalLink, setOpenModalLink] = useState(false);

    const handleOpenModalLink = () => {
        setOpenModalLink(true);
    };

    const handleCloseModalLink = () => {
        setOpenModalLink(false);
    };

    const [openModalEvi, setOpenModalEvi] = useState(false);

    const handleOpenModalEvi = () => {
        setOpenModalEvi(true);
    };

    const handleCloseModalEvi = () => {
        setOpenModalEvi(false);
    };

    const [openModalInd, setOpenModalInd] = useState(false);

    const handleOpenModalInd = () => {
        setOpenModalInd(true);
    };

    const handleCloseModalInd = () => {
        setOpenModalInd(false);
    };

    // Manejar cambios en los campos del formulario
    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setProcessData((prevProcessData) => ({ ...prevProcessData, [id]: value }));
    };
    const handleCategoryChange = (_event, newValue) => {
        setProcessData(initialData);
        setCodingAux('');
        setProcessData((prevProcessData) => ({
            ...prevProcessData,
            category: newValue || ''
        }));

    };
    const handleTypeChange = (_event, newValue) => {
        setProcessData((prevProcessData) => ({
            ...prevProcessData,
            type: newValue || ''
        }));
    };
    const handleprocessChange = (_event, newValue) => {
        setProcessData((prevProcessData) => ({
            ...prevProcessData,
            process: newValue
        }));
        // Hereda el tipo del padre
        setProcessData((prevProcessData) => ({
            ...prevProcessData,
            type: newValue.type || ''
        }));
        // Hereda los documentos del padre
        setProcessData((prevProcessData) => ({
            ...prevProcessData,
            linked_documents: (newValue.linked_documents || []).map((doc) => ({
                ...doc,
                isParentDocument: true, // Añade el flag para indicar que es un documento del padre
            }))
        }));
        setProcessData((prevProcessData) => ({
            ...prevProcessData,
            linked_evidences: (newValue.linked_evidences || []).map((evi) => ({
                ...evi,
                isParentLinkedEvidence: true,
            }))
        }));
        setProcessData((prevProcessData) => ({
            ...prevProcessData,
            linked_documents: (AllDocuments.filter((doc) => doc.process.id === newValue.id) || []).map((doc) => ({
                ...doc,
                isParentDocument: true,
            }))
        }));
    };
    const handleResponsibleChange = (_event, newValue) => {
        setProcessData((prevProcessData) => ({
            ...prevProcessData,
            unit: newValue
        }));
    };
    const handleDateChange = (newValue) => {
        setProcessData((prevData) => ({
            ...prevData,
            approval_date: newValue, // Almacena el valor tal como lo selecciona el usuario
        }));
        console.log('Links:', processData.linked_documents, processData.linked_evidences);
    };

    const handleCodingChange = (e) => {
        const value = e.target.value.replace(/[^0-9]/g, ''); // Filtrar caracteres no numéricos

        setCodingAux(value); // Actualizar codingAux con el valor limpio

        // Si el campo está vacío, actualizar processData con coding como una cadena vacía
        if (value === '') {
            setProcessData((prevProcessData) => ({
                ...prevProcessData,
                coding: ''
            }));
        }
    };

    const addDocumentToProcess = (newDocument) => {
        setNoDocumentsMessage(false);
        setNoDocumentsDisabled(true);
        setDocuments((prevDocuments) => [...prevDocuments, newDocument]);
    };

    const linkDocEviToProcess = (newLinkedDoc, newLinkedEvi) => {
        if (newLinkedDoc.length > 0 || newLinkedEvi.length > 0) {
            setNoDocumentsMessage(false);
            setNoDocumentsDisabled(true);
        }
        setProcessData((prevProcessData) => ({
            ...prevProcessData,
            linked_documents: [...prevProcessData.linked_documents, ...newLinkedDoc],
            linked_evidences: [...prevProcessData.linked_evidences, ...newLinkedEvi],
        }));
    };

    const handleNoDocuments = () => {
        // Mostrar el mensaje al hacer clic en el botón
        setNoDocumentsMessage(true);
        setNoDocumentsDisabled(true);
    };

    const addEvidenceToProcess = (newEvidence) => {
        setNoEvidencesMessage(false);
        setNoEvidencesDisabled(true);
        setEvidences((prevEvidences) => [...prevEvidences, newEvidence]);
    };

    const handleNoEvidences = () => {
        setNoEvidencesMessage(true);
        setNoEvidencesDisabled(true);
    };

    const addIndicatorToProcess = (newIndicator) => {
        setNoIndicatorsMessage(false);
        setNoIndicatorsDisabled(true);
        setIndicators((prevIndicators) => [...prevIndicators, newIndicator]);
    };

    const handleNoIndicators = () => {
        setNoIndicatorsMessage(true);
        setNoIndicatorsDisabled(true);
    };

    const fetchProcesses = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await ProcessService.getAllProcesses(token);
            setProcesses(response.processList);
        } catch (error) {
            console.error('Error fetching process:', error);
        }
    };
    const fetchUnits = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await UnitService.getAllUnits(token);
            setUnits(response.unitList);
        } catch (error) {
            console.error('Error fetching unit:', error);
        }
    };
    const fetchDocuments = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await DocumentService.getAllDocuments(token);
            setAllDocuments(response.documentList);
        } catch (error) {
            console.error('Error fetching document:', error);
        }
    };

    useEffect(() => {
        fetchProcesses();
        fetchUnits();
        fetchDocuments();
    }, []);

    useEffect(() => {
        if (executionCount < 16) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormCategory();
    }, [processData.category]);
    useEffect(() => {
        if (executionCount < 16) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormprocess();
    }, [processData.process]);
    useEffect(() => {
        if (executionCount < 16) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormType();
    }, [processData.type]);
    useEffect(() => {
        if (executionCount < 16) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormCoding();
    }, [codingAux]);
    useEffect(() => {
        if (executionCount < 16) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormName();
    }, [processData.process_name]);
    useEffect(() => {
        if (executionCount < 16) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormUnit();
    }, [processData.unit]);
    useEffect(() => {
        if (executionCount < 16) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormVersion();
    }, [processData.version]);
    useEffect(() => {
        if (executionCount < 16) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormDate();
    }, [processData.approval_date]);

    const validateFormCategory = () => {
        let errorText = '';
        if (!processData.category.trim()) {
            errorText += 'Es obligatorio seleccionar una categoría.';
            setCategoryError(true)
        } else { setCategoryError(false) }
        setCategoryErrorMessage(errorText)
        setEnableCa(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormprocess = () => {
        let errorText = '';
        if (!processes) {
            errorText += 'No existen procesos, debe existir un proceso para tener subprocesos.';
            setProcessesError(true)
        } else if (!processData.process) {
            errorText += 'Es obligatorio indicar un proceso responsable.';
            setProcessesError(true)
        } else { setProcessesError(false) }
        setProcessesErrorMessage(errorText)
        setEnableF(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormType = () => {
        let errorText = '';
        if (!processData.type.trim()) {
            errorText += 'Es obligatorio seleccionar un tipo de proceso.';
            setTypeError(true)
        } else { setTypeError(false) }
        setTypeErrorMessage(errorText)
        setEnableT(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormCoding = () => {
        let errorText = '';
        if (!codingAux.trim()) {
            errorText += 'Es obligatorio indicar un codigo.';
            setCodingError(true)
        } else {
            setCodingError(false)
            //setProcessData((prevProcessData) => ({ ...prevProcessData, coding: (getCodingPrefix() + codingAux) }));
            setProcessData((prevProcessData) => ({ ...prevProcessData, coding: (getCodingPrefix() + codingAux.padStart(3, '0')) }));
        }
        setCodingErrorMessage(errorText)
        setEnableCo(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormName = () => {
        let errorText = '';
        if (!processData.process_name.trim()) {
            errorText += 'Es obligatorio indicar un nombre.';
            setNameError(true)
        } else { setNameError(false) }
        setNameErrorMessage(errorText)
        setEnableN(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormUnit = () => {
        let errorText = '';
        if (!processData.unit) {
            errorText += 'Es obligatorio indicar una unidad responsable.';
            setUnitsError(true)
        } else { setUnitsError(false) }
        setUnitsErrorMessage(errorText)
        setEnableU(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormVersion = () => {
        let errorText = '';
        if (!processData.version.trim()) {
            errorText += 'Es obligatorio indicar una version.';
            setVersionError(true)
        } else { setVersionError(false) }
        setVersionErrorMessage(errorText)
        setEnableV(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormDate = () => {
        let errorText = '';
        if (!processData.approval_date) {
            errorText += 'Es obligatorio indicar una fecha.';
            setDateError(true)
        } else { setDateError(false) }
        setDateErrorMessage(errorText)
        setEnableD(!errorText); // Habilita el botón si no hay mensajes de error
    };

    const getCodingPrefix = () => {
        if (processData.category === 'Proceso') {
            switch (processData.type) {
                case 'Estratégico':
                    return 'PR/ES/';
                case 'Clave':
                    return 'PR/CL/';
                case 'Soporte':
                    return 'PR/SO/';
                default:
                    return '';
            }
        } else if (processData.category === 'Subproceso' && enableF && processData.process) {
            return 'SB' + processData.process.coding + '-';
        }
        return '';
    };

    const deleteDocument = async (coding) => {
        const confirmDelete = window.confirm('¿Seguro que quieres borrar el documento?');
        if (confirmDelete) {
            const updatedDocuments = documents.filter(document => document.coding !== coding);
            setDocuments(updatedDocuments);
            if (updatedDocuments.length === 0) {
                setNoDocumentsDisabled(false);
            }
        }
    };

    const deleteEvidence = (coding) => {
        const confirmDelete = window.confirm('¿Seguro que quieres borrar la evidencia?');
        if (confirmDelete) {
            const updatedEvidences = evidences.filter(evidence => evidence.coding !== coding);
            setEvidences(updatedEvidences);
            if (updatedEvidences.length === 0) {
                setNoEvidencesDisabled(false);
            }
        }
    };

    const deleteIndicator = (coding) => {
        const confirmDelete = window.confirm('¿Seguro que quieres borrar el indicador?');
        if (confirmDelete) {
            const updatedIndicators = indicators.filter(indicator => indicator.coding !== coding);
            setIndicators(updatedIndicators);
            if (updatedIndicators.length === 0) {
                setNoIndicatorsDisabled(false);
            }
        };
    }

    const deleteLinkedDocument = async (documentId) => {
        const confirmDelete = window.confirm('¿Seguro que quieres desasociar este documento?');
        if (confirmDelete) {
            const updatedDocuments = processData.linked_documents.filter(document => document.id !== documentId);
            setProcessData((prevProcessData) => ({
                ...prevProcessData,
                linked_documents: updatedDocuments
            }));
            if (updatedDocuments.length === 0) {
                setNoDocumentsDisabled(false);
            }
        }
    };

    const deleteLinkedEvidence = async (evidenceId) => {
        const confirmDelete = window.confirm('¿Seguro que quieres desasocioar esta evidencia?');
        if (confirmDelete) {
            const updatedEvidences = processData.linked_evidences.filter(evidence => evidence.id !== evidenceId);
            setProcessData((prevProcessData) => ({
                ...prevProcessData,
                linked_evidences: updatedEvidences
            }));
            if (updatedEvidences.length === 0) {
                setNoDocumentsDisabled(false);
            }
        }
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            console.log("Data sended:", processData);
            // Call the register method from UserService
            const token = localStorage.getItem('token');
            const res = await ProcessService.addProcess(processData, token);
            console.log(res);

            if (res.error) {
                setErrorMessage(res.error);
            } else {
                // Limpiar errores previos si todo va bien
                setErrorMessage('');

                for (const document of documents) {
                    const docData = {
                        ...document,
                        process: res.process
                    };
                    try {
                        const documentRes = await DocumentService.addDocument(docData, token);
                        console.log('Documento añadido:', documentRes);
                    } catch (error) {
                        console.error('Error al añadir el documento:', error);
                        setErrorMessage('Error al añadir el documento');
                    }
                }

                for (const evidence of evidences) {
                    const eviData = {
                        ...evidence,
                        process: res.process
                    };

                    try {
                        const evidenceRes = await EvidenceService.addEvidence(eviData, token);
                        console.log('Evidencia añadida:', evidenceRes);
                    } catch (error) {
                        console.error('Error al añadir la evidencia:', error);
                        setErrorMessage('Error al añadir la evidencia');
                    }
                }

                for (const indicator of indicators) {
                    const indData = {
                        ...indicator,
                        process: res.process
                    };

                    try {
                        const indicatorRes = await IndicatorService.addIndicator(indData, token);
                        console.log('Indicador añadida:', indicatorRes);
                    } catch (error) {
                        console.error('Error al añadir el indicador:', error);
                        setErrorMessage('Error al añadir el indicador');
                    }
                }

                setProcessData(initialData);
                setCodingAux('');
                navigate('/admin/process-management');
            }
        } catch (error) {
            setErrorMessage('Error al registrar el usuario');
            console.error(error);
        }
    };

    const [categoryError, setCategoryError] = React.useState(false);
    const [categoryErrorMessage, setCategoryErrorMessage] = React.useState('');
    const [processesError, setProcessesError] = React.useState(false);
    const [processesErrorMessage, setProcessesErrorMessage] = React.useState('');
    const [typeError, setTypeError] = React.useState(false);
    const [typeErrorMessage, setTypeErrorMessage] = React.useState('');
    const [codingError, setCodingError] = React.useState(false);
    const [codingErrorMessage, setCodingErrorMessage] = React.useState('');
    const [nameError, setNameError] = React.useState(false);
    const [nameErrorMessage, setNameErrorMessage] = React.useState('');
    const [unitsError, setUnitsError] = React.useState(false);
    const [unitsErrorMessage, setUnitsErrorMessage] = React.useState('');
    const [versionError, setVersionError] = React.useState(false);
    const [versionErrorMessage, setVersionErrorMessage] = React.useState('');
    const [dateError, setDateError] = React.useState(false);
    const [dateErrorMessage, setDateErrorMessage] = React.useState('');

    const [errorMessage, setErrorMessage] = useState('');

    const [enableCa, setEnableCa] = useState(false);
    const [enableF, setEnableF] = useState(true);
    const [enableT, setEnableT] = useState(false);
    const [enableCo, setEnableCo] = useState(false);
    const [enableN, setEnableN] = useState(false);
    const [enableU, setEnableU] = useState(false);
    const [enableV, setEnableV] = useState(false);
    const [enableD, setEnableD] = useState(false);

    return (
        <div className="auth-container">

            <Modal
                id="popupAddDoc"
                open={openModal}
                onClose={handleCloseModal}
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
                        onClick={handleCloseModal}
                        sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                        }}
                    >
                        <CloseIcon />
                    </IconButton>

                    <AddDoc processCoding={processData.coding} handleCloseModal={handleCloseModal} addDocumentToProcess={addDocumentToProcess} documents={documents} />

                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                        <Button
                            onClick={handleCloseModal}
                            variant="outlined"

                        >
                            Cerrar
                        </Button>
                    </Box>

                </Box>


            </Modal>


            <Modal
                id="popupAddDoc"
                open={openModalLink}
                onClose={handleCloseModalLink}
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
                        onClick={handleCloseModalLink}
                        sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                        }}
                    >
                        <CloseIcon />
                    </IconButton>

                    <LinkDocEvi handleCloseModal={handleCloseModalLink} linkDocEviToProcess={linkDocEviToProcess} linked_documents={processData.linked_documents} linked_evidences={processData.linked_evidences} />

                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                        <Button
                            onClick={handleCloseModalLink}
                            variant="outlined"

                        >
                            Cerrar
                        </Button>
                    </Box>

                </Box>


            </Modal>



            <Modal
                id="popupAddEvi"
                open={openModalEvi}
                onClose={handleCloseModalEvi}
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
                        onClick={handleCloseModalEvi}
                        sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                        }}
                    >
                        <CloseIcon />
                    </IconButton>

                    <AddEvi processCoding={processData.coding} handleCloseModal={handleCloseModalEvi} addEvidenceToProcess={addEvidenceToProcess} evidences={evidences} />

                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                        <Button
                            onClick={handleCloseModalEvi}
                            variant="outlined"

                        >
                            Cerrar
                        </Button>
                    </Box>

                </Box>


            </Modal>


            <Modal
                id="popupAddInd"
                open={openModalInd}
                onClose={handleCloseModalInd}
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
                        onClick={handleCloseModalInd}
                        sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                        }}
                    >
                        <CloseIcon />
                    </IconButton>

                    <AddInd processCoding={processData.coding} handleCloseModal={handleCloseModalInd} addIndicatorToProcess={addIndicatorToProcess} indicators={indicators} />

                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                        <Button
                            onClick={handleCloseModalInd}
                            variant="outlined"

                        >
                            Cerrar
                        </Button>
                    </Box>

                </Box>


            </Modal>


            <CssBaseline enableColorScheme />
            <SignInContainer direction="column" justifyContent="space-between">
                <Card variant="outlined">
                    <Typography
                        component="h1"
                        variant="h4"
                        textAlign="center"
                        sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
                    >
                        Añadir un proceso del SAIC
                    </Typography>
                    <Box
                        component="form"
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            width: '100%',
                            gap: 2,
                        }}
                    >
                        <FormControl>
                            <Autocomplete
                                options={categoryOptions}
                                renderInput={(params) => <TextField
                                    error={categoryError}
                                    helperText={categoryErrorMessage}
                                    required
                                    {...params}
                                    id="category"
                                    name="category"
                                    label="Categoría"
                                    color={categoryError ? 'error' : 'primary'} />}
                                fullWidth

                                value={processData.category}
                                onChange={handleCategoryChange}
                            />
                        </FormControl>
                        {processData.category === 'Subproceso' && (
                            <FormControl>
                                <Autocomplete
                                    options={processes ? processes.filter(process => !process.is_subprocess) : []}
                                    getOptionLabel={(option) => option.process_name || 'Vacio'}     // modificar el option.username por el .process?name correspondiente
                                    renderInput={(params) => <TextField
                                        error={processesError}
                                        helperText={processesErrorMessage}
                                        required
                                        {...params}
                                        id="process"
                                        name="process"
                                        label="Proceso padre"
                                        color={processesError ? 'error' : 'primary'} />}
                                    fullWidth
                                    disableClearable
                                    value={processData.process}
                                    onChange={handleprocessChange}
                                    disabled={!processes}
                                />
                            </FormControl>
                        )}
                        <FormControl>
                            <Autocomplete
                                options={typeOptions}
                                renderInput={(params) => <TextField
                                    error={typeError}
                                    helperText={typeErrorMessage}
                                    required
                                    {...params}
                                    id="type"
                                    name="type"
                                    label="Tipo de proceso"
                                    color={typeError ? 'error' : 'primary'} />}
                                fullWidth

                                disabled={!(processData.category === 'Proceso')}
                                value={processData.type}
                                onChange={handleTypeChange}
                            />
                        </FormControl>
                        <FormControl fullWidth>
                            {/* Renderización condicional para Typography basado en enableT y categoría */}
                            <Box display="flex" alignItems="center">
                                {enableT && (
                                    <Typography
                                        style={{ marginRight: '8px' }} // Espacio entre Typography y TextField
                                    >
                                        {getCodingPrefix()}
                                    </Typography>
                                )}
                                <TextField
                                    error={codingError}
                                    helperText={codingErrorMessage}
                                    required
                                    id="coding"
                                    name="coding"
                                    label="Codificación"
                                    type="text"
                                    color={codingError ? 'error' : 'primary'}
                                    value={codingAux}
                                    onChange={handleCodingChange}
                                    slotProps={{
                                        htmlInput: {
                                            maxLength: 3,           // Limita a 3 caracteres
                                            pattern: '[0-9]*'      // Solo permite números
                                        }
                                    }}
                                    disabled={!enableT}
                                />

                            </Box>
                        </FormControl>
                        <FormControl>
                            <TextField
                                error={nameError}
                                helperText={nameErrorMessage}
                                required
                                fullWidth
                                id="process_name"
                                name="process_name"
                                label="Nombre del proceso"
                                variant="outlined"
                                color={nameError ? 'error' : 'primary'}

                                value={processData.process_name}
                                onChange={handleInputChange}
                            />
                        </FormControl>
                        <FormControl>
                            <Autocomplete
                                options={units || []}
                                getOptionLabel={(option) => option.unit_name || 'Vacio'}     // modificar el option.username por el .process?name correspondiente
                                renderInput={(params) => <TextField
                                    error={unitsError}
                                    helperText={unitsErrorMessage}
                                    required
                                    {...params}
                                    id="unit"
                                    name="unit"
                                    label="Unidad responsable"
                                    color={unitsError ? 'error' : 'primary'} />}
                                fullWidth

                                value={processData.unit}
                                onChange={handleResponsibleChange}
                            />
                        </FormControl>
                        <FormControl>
                            <TextField
                                error={versionError}
                                helperText={versionErrorMessage}
                                required
                                fullWidth
                                id="version"
                                name="version"
                                label="Versión"
                                variant="outlined"
                                color={versionError ? 'error' : 'primary'}

                                value={processData.version}

                                onChange={(e) => { setProcessData({ ...processData, version: e.target.value.replace(/[^0-9.]/g, '') }) }}
                                slotProps={{
                                    htmlInput: {
                                        pattern: '[0-9.]*'     // Solo permite números y puntos
                                    }
                                }}
                            />
                        </FormControl>
                        <FormControl>
                            <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="es"> {/* Cambia el idioma al español */}
                                <DatePicker
                                    label="Fecha de aprobación"

                                    format="DD/MM/YYYY" // Cambia el formato de visualización a DD/MM/YYYY
                                    slotProps={{
                                        textField: {
                                            required: true,             // Campo requerido
                                            error: dateError,           // Indica si hay un error
                                            helperText: dateErrorMessage, // Mensaje de error
                                            id: "approval_date",        // ID del campo de texto
                                            name: "approval_date",      // Nombre del campo de texto
                                            color: dateError ? 'error' : 'primary', // Cambia el color según haya error o no
                                        },
                                    }}

                                    value={processData.approval_date}
                                    onChange={handleDateChange}
                                />
                            </LocalizationProvider>
                        </FormControl>

                        <Stack direction="row">
                            <Typography variant="body1" style={{ color: 'red', marginRight: '5px' }}>
                                *
                            </Typography>
                            <Typography variant="body1" style={{ marginRight: '10px' }}>
                                Documentos de referencia :
                            </Typography>

                        </Stack>

                        {Array.isArray(documents) && documents.length > 0 ? (
                            <>
                                {documents.map((document, index) => (
                                    <Box display="flex" alignItems="center" justifyContent="space-between">
                                        <Stack direction="row" spacing={2}>
                                            <AddCircleOutlineIcon style={{ backgroundColor: '#b0b0b0', color: 'white', borderRadius: '50%' }} />

                                            <Typography variant="body1" key={index}>{document.document_name}</Typography>
                                        </Stack>
                                        <Stack direction="row" spacing={2}>
                                            <IconButton
                                                // onClick={...}
                                                style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                                            >
                                                <EditOutlinedIcon />
                                            </IconButton>

                                            <IconButton
                                                onClick={() => deleteDocument(document.coding)}
                                                style={{ backgroundColor: '#d32f2f', color: 'white', borderRadius: '50%' }}
                                            >
                                                <DeleteForeverOutlinedIcon />
                                            </IconButton>
                                        </Stack>
                                    </Box>

                                ))}
                            </>
                        ) : (
                            <></>
                        )}

                        {Array.isArray(processData.linked_documents) && processData.linked_documents.length > 0 ? (
                            <>
                                {processData.linked_documents.map((document, index) => (
                                    <Box display="flex" alignItems="center" justifyContent="space-between">
                                        <Stack direction="row" spacing={2}>
                                            <AddLinkIcon style={{ backgroundColor: '#b0b0b0', color: 'white', borderRadius: '50%' }} />

                                            <Typography variant="body1" key={index}>{document.document_name}</Typography>
                                        </Stack>
                                        <Stack direction="row" spacing={2}>
                                            <IconButton
                                                onClick={() => deleteLinkedDocument(document.id)}
                                                disabled={document.isParentDocument}
                                                style={{ backgroundColor: document.isParentDocument ? '#d3d3d3' : '#d32f2f', color: 'white', borderRadius: '50%' }}
                                            >
                                                <DeleteForeverOutlinedIcon />
                                            </IconButton>
                                        </Stack>
                                    </Box>

                                ))}
                            </>
                        ) : (
                            <></>
                        )}

                        {Array.isArray(processData.linked_evidences) && processData.linked_evidences.length > 0 ? (
                            <>
                                {processData.linked_evidences.map((evidence, index) => (
                                    <Box display="flex" alignItems="center" justifyContent="space-between">
                                        <Stack direction="row" spacing={2}>
                                            <AddLinkIcon style={{ backgroundColor: '#b0b0b0', color: 'white', borderRadius: '50%' }} />

                                            <Typography variant="body1" key={index}>{evidence.evidence_name}</Typography>
                                        </Stack>
                                        <Stack direction="row" spacing={2}>
                                            <IconButton
                                                onClick={() => deleteLinkedEvidence(evidence.id)}
                                                disabled={evidence.isParentLinkedEvidence}
                                                style={{ backgroundColor: evidence.isParentLinkedEvidence ? '#d3d3d3' : '#d32f2f', color: 'white', borderRadius: '50%' }}
                                            >
                                                <DeleteForeverOutlinedIcon />
                                            </IconButton>
                                        </Stack>
                                    </Box>

                                ))}
                            </>
                        ) : (
                            <></>
                        )}

                        {noDocumentsMessage && (
                            <Typography variant="body1">
                                {noDocumentsMessageText}
                            </Typography>
                        )}

                        <Stack direction="row" spacing={2}>
                            <IconButton
                                onClick={handleOpenModal}
                                disabled={processData.coding === ''}
                                style={{ backgroundColor: (processData.coding === '') ? '#d3d3d3' : '#1976d2', color: 'white', borderRadius: '50%' }}
                            >
                                <AddCircleOutlineIcon />
                            </IconButton>
                            <IconButton
                                onClick={handleOpenModalLink}
                                style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                            >
                                <AddLinkIcon />
                            </IconButton>

                            <IconButton
                                onClick={handleNoDocuments}
                                disabled={noDocumentsDisabled}
                                style={{
                                    backgroundColor: noDocumentsDisabled ? '#d3d3d3' : '#1976d2', // Fondo azul si está habilitado, gris si está deshabilitado
                                    color: 'white',
                                    borderRadius: '50%',
                                }}
                            >
                                <DoNotDisturbIcon />
                            </IconButton>
                        </Stack>

                        <Stack direction="row">
                            <Typography variant="body1" style={{ color: 'red', marginRight: '5px' }}>
                                *
                            </Typography>
                            <Typography variant="body1" style={{ marginRight: '10px' }}>
                                Evidencias :
                            </Typography>

                        </Stack>

                        {Array.isArray(evidences) && evidences.length > 0 ? (
                            <>
                                {evidences.map((evidence, index) => (
                                    <Box display="flex" alignItems="center" justifyContent="space-between">
                                        <Stack direction="row" spacing={2}>
                                            <AddCircleOutlineIcon style={{ backgroundColor: '#b0b0b0', color: 'white', borderRadius: '50%' }} />

                                            <Typography variant="body1" key={index}>{evidence.evidence_name}</Typography>
                                        </Stack>
                                        <Stack direction="row" spacing={2}>
                                            <IconButton
                                                // onClick={...}
                                                style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                                            >
                                                <EditOutlinedIcon />
                                            </IconButton>

                                            <IconButton
                                                onClick={() => deleteEvidence(evidence.coding)}
                                                style={{ backgroundColor: '#d32f2f', color: 'white', borderRadius: '50%' }}
                                            >
                                                <DeleteForeverOutlinedIcon />
                                            </IconButton>
                                        </Stack>
                                    </Box>

                                ))}
                            </>
                        ) : (
                            <></>
                        )}

                        {noEvidencesMessage && (
                            <Typography variant="body1">
                                {noEvidencesMessageText}
                            </Typography>
                        )}

                        <Stack direction="row" spacing={2}>
                            <IconButton
                                onClick={handleOpenModalEvi}
                                disabled={processData.coding === ''}
                                style={{ backgroundColor: (processData.coding === '') ? '#d3d3d3' : '#1976d2', color: 'white', borderRadius: '50%' }}
                            >
                                <AddCircleOutlineIcon />
                            </IconButton>

                            <IconButton
                                onClick={handleNoEvidences}
                                disabled={noEvidencesDisabled}
                                style={{
                                    backgroundColor: noEvidencesDisabled ? '#d3d3d3' : '#1976d2',
                                    color: 'white',
                                    borderRadius: '50%',
                                }}
                            >
                                <DoNotDisturbIcon />
                            </IconButton>
                        </Stack>

                        <Stack direction="row">
                            <Typography variant="body1" style={{ color: 'red', marginRight: '5px' }}>
                                *
                            </Typography>
                            <Typography variant="body1" style={{ marginRight: '10px' }}>
                                Indicadores:
                            </Typography>
                        </Stack>

                        {Array.isArray(indicators) && indicators.length > 0 ? (
                            <>
                                {indicators.map((indicator, index) => (
                                    <Box display="flex" alignItems="center" justifyContent="space-between" key={index}>
                                        <Stack direction="row" spacing={2}>
                                            <AddCircleOutlineIcon style={{ backgroundColor: '#b0b0b0', color: 'white', borderRadius: '50%' }} />
                                            <Typography variant="body1">{indicator.indicator_name}</Typography>
                                        </Stack>
                                        <Stack direction="row" spacing={2}>
                                            <IconButton
                                                // onClick={...}
                                                style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                                            >
                                                <EditOutlinedIcon />
                                            </IconButton>

                                            <IconButton
                                                onClick={() => deleteIndicator(indicator.coding)}
                                                style={{ backgroundColor: '#d32f2f', color: 'white', borderRadius: '50%' }}
                                            >
                                                <DeleteForeverOutlinedIcon />
                                            </IconButton>
                                        </Stack>
                                    </Box>
                                ))}
                            </>
                        ) : (
                            <></>
                        )}

                        {noIndicatorsMessage && (
                            <Typography variant="body1">
                                {noIndicatorsMessageText}
                            </Typography>
                        )}

                        <Stack direction="row" spacing={2}>
                            <IconButton
                                onClick={handleOpenModalInd}
                                disabled={processData.coding === ''}
                                style={{ backgroundColor: processData.coding === '' ? '#d3d3d3' : '#1976d2', color: 'white', borderRadius: '50%' }}
                            >
                                <AddCircleOutlineIcon />
                            </IconButton>

                            <IconButton
                                onClick={handleNoIndicators}
                                disabled={noIndicatorsDisabled}
                                style={{
                                    backgroundColor: noIndicatorsDisabled ? '#d3d3d3' : '#1976d2',
                                    color: 'white',
                                    borderRadius: '50%',
                                }}
                            >
                                <DoNotDisturbIcon />
                            </IconButton>
                        </Stack>


                        <FormControl>
                            {errorMessage && <Typography color="error">{errorMessage}</Typography>}
                        </FormControl>

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            onClick={handleSubmit}
                            disabled={!enableCo || !enableN || !enableU || !enableV || !enableD} // Botón deshabilitado si el formulario no es válido
                        >
                            Añadir nuevo proceso
                        </Button>
                    </Box>
                </Card>
            </SignInContainer>
        </div>
    );
}

export default AddProcessPage;