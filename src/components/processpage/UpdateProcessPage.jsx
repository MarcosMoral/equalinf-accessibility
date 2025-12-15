// src/components/processpage/UpdateProcessPage.jsx
import * as React from 'react';
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import UnitService from '../service/UnitService';
import ProcessService from '../service/ProcessService';
import DocumentService from '../service/DocumentService';
import EvidenceService from '../service/EvidenceService';
import IndicatorService from '../service/IndicatorService';
import IndicatorGroupService from '../service/IndicatorGroupService';
import AddDoc from './elements/documents/AddDoc';
import AddEvi from './elements/evidences/AddEvi';
import AddInd from './elements/indicators/AddInd';
import AddIndGroup from './elements/indicators/AddIndGroup';
import UpdateDoc from './elements/documents/UpdateDoc';
import UpdateEvi from './elements/evidences/UpdateEvi';
import UpdateInd from './elements/indicators/UpdateInd';
import UpdateIndGroup from './elements/indicators/UpdateIndGroup';
import LinkDocEvi from './elements/documents/LinkDocEvi';

// imports for styled components
import { TextField, Autocomplete, Box, Typography, Button, CssBaseline, Stack, FormControl, Tooltip, FormHelperText } from '@mui/material';
import MuiCard from '@mui/material/Card';
import { styled } from '@mui/material/styles';

// imports for year management
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

// imports for icons
import { IconButton, Modal } from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import AddLinkIcon from '@mui/icons-material/AddLink';
import DoNotDisturbIcon from '@mui/icons-material/DoNotDisturb';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteForeverOutlinedIcon from '@mui/icons-material/DeleteForeverOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CloseIcon from '@mui/icons-material/Close';

import dayjs from 'dayjs';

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

function UpdateProcessPage() {
    const { processId } = useParams();
    const navigate = useNavigate();

    const categoryOptions = ['Proceso', 'Subproceso'];
    const typeOptions = ['Estratégico', 'Clave', 'Soporte'];
    const [processData, setProcessData] = useState(initialData);

    const [allDocuments, setAllDocuments] = useState([]);

    const [processes, setProcesses] = useState([]);
    const [units, setUnits] = useState([]);
    const [codingAux, setCodingAux] = useState('');

    const [noDocumentsMessage, setNoDocumentsMessage] = useState(false);
    const [noDocumentsDisabled, setNoDocumentsDisabled] = useState(false);
    const [documents, setDocuments] = useState([]);
    const [newDocuments, setNewDocuments] = useState([]);
    const [updatedDocuments, setUpdatedDocuments] = useState([]);
    const [deletedDocuments, setDeletedDocuments] = useState([]);
    const noDocumentsMessageText = processData.category === 'Subproceso'
        ? 'Este subproceso no tiene documentos de referencia asociados.'
        : 'Este proceso no tiene documentos de referencia asociados.';

    const [noEvidencesMessage, setNoEvidencesMessage] = useState(false);
    const [noEvidencesDisabled, setNoEvidencesDisabled] = useState(false);
    const [evidences, setEvidences] = useState([]);
    const [newEvidences, setNewEvidences] = useState([]);
    const [updatedEvidences, setUpdatedEvidences] = useState([]);
    const [deletedEvidences, setDeletedEvidences] = useState([]);
    const noEvidencesMessageText = processData.category === 'Subproceso'
        ? 'Este subproceso no tiene evidencias asociados.'
        : 'Este proceso no tiene evidencias asociadas.';

    const [noIndicatorsMessage, setNoIndicatorsMessage] = useState(false);
    const [noIndicatorsDisabled, setNoIndicatorsDisabled] = useState(false);

    const noIndicatorsMessageText = processData.category === 'Subproceso'
        ? 'Este subproceso no tiene indicadores asociados.'
        : 'Este proceso no tiene indicadores asociados.';

    const [indicatorGroups, setIndicatorGroups] = useState([]);
    const [newIndicatorGroups, setNewIndicatorGroups] = useState([]);
    const [updatedIndicatorGroups, setUpdatedIndicatorGroups] = useState([]);
    const [deletedIndicatorGroups, setDeletedIndicatorGroups] = useState([]);
    const [indGroupName, setIndGroupName] = useState('');
    const [indGroupCoding, setIndGroupCoding] = useState('');
    const [indicators, setIndicators] = useState([]);
    const [addIndicators, setAddIndicators] = useState([]);
    const [editIndicators, setEditIndicators] = useState([]);
    const [newIndicators, setNewIndicators] = useState([]);
    const [updatedIndicators, setUpdatedIndicators] = useState([]);
    const [deletedIndicators, setDeletedIndicators] = useState([]);
    const [openModal, setOpenModal] = useState(false);
    const handleOpenModal = () => {
        setOpenModal(true);
    };
    const handleCloseModal = (imAdd) => {
        let confirmClose = true;
        if (!imAdd) confirmClose = window.confirm('¿Seguro que quieres cerrar? No se guardarán los cambios.');
        if (confirmClose) setOpenModal(false);
    };

    const [openModalLink, setOpenModalLink] = useState(false);
    const handleOpenModalLink = () => {
        setOpenModalLink(true);
    };
    const handleCloseModalLink = (imAdd) => {
        let confirmClose = true;
        if (!imAdd) confirmClose = window.confirm('¿Seguro que quieres cerrar? No se guardarán los cambios.');
        if (confirmClose) setOpenModalLink(false);
    };

    const [openModalEditDoc, setOpenModalEditDoc] = useState(false);
    const [docCoding, setDocCoding] = useState('');
    const handleOpenModalEditDoc = (coding) => {
        setDocCoding(coding);
        setOpenModalEditDoc(true);
    };
    const handleCloseModalEditDoc = (imAdd) => {
        let confirmClose = true;
        if (!imAdd) confirmClose = window.confirm('¿Seguro que quieres cerrar? No se guardarán los cambios.');
        if (confirmClose) setOpenModalEditDoc(false);
    };

    const [openModalEvi, setOpenModalEvi] = useState(false);
    const handleOpenModalEvi = () => {
        setOpenModalEvi(true);
    };
    const handleCloseModalEvi = (imAdd) => {
        let confirmClose = true;
        if (!imAdd) confirmClose = window.confirm('¿Seguro que quieres cerrar? No se guardarán los cambios.');
        if (confirmClose) setOpenModalEvi(false);
    };

    const [openModalEditEvi, setOpenModalEditEvi] = useState(false);
    const [evidCoding, setEvidCoding] = useState('');
    const handleOpenModalEditEvi = (coding) => {
        setEvidCoding(coding);
        setOpenModalEditEvi(true);
    };
    const handleCloseModalEditEvi = (imAdd) => {
        let confirmClose = true;
        if (!imAdd) confirmClose = window.confirm('¿Seguro que quieres cerrar? No se guardarán los cambios.');
        if (confirmClose) setOpenModalEditEvi(false);
    };

    const [openModalInd, setOpenModalInd] = useState(false);
    const handleOpenModalInd = (groupCoding, group_name) => {
        setIndGroupCoding(groupCoding);
        setIndGroupName(group_name);
        const isNewIndicatorGroup = newIndicatorGroups.some(
            (group) => group.coding === groupCoding
        );
        if (isNewIndicatorGroup) {
            setAddIndicators(newIndicatorGroups.find(group => group.coding === groupCoding).indicators);
        } else {
            const existingGroupIndicators = indicators
                .filter(
                    (indicator) =>
                        indicator.indicatorGroup &&
                        indicator.indicatorGroup.coding === groupCoding
                )
            const newIndicatorsForExistingGroup = indicatorGroups.find(group => group.coding === groupCoding)?.indicators || [];
            setAddIndicators([...existingGroupIndicators, ...newIndicatorsForExistingGroup]);
        }
        setOpenModalInd(true);
    };
    const handleCloseModalInd = (imAdd) => {
        let confirmClose = true;
        if (!imAdd) confirmClose = window.confirm('¿Seguro que quieres cerrar? No se guardarán los cambios.');
        if (confirmClose) setOpenModalInd(false);
    };

    const [openModalIndGroup, setOpenModalIndGroup] = useState(false);
    const handleOpenModalIndGroup = () => {
        setOpenModalIndGroup(true);
    };
    const handleCloseModalIndGroup = (imAdd) => {
        let confirmClose = true;
        if (!imAdd) confirmClose = window.confirm('¿Seguro que quieres cerrar? No se guardarán los cambios.');
        if (confirmClose) setOpenModalIndGroup(false);
    };

    const [openModalEditIndGroup, setOpenModalEditIndGroup] = useState(false);
    const handleOpenModalEditIndGroup = (coding, group_name) => {
        setIndGroupCoding(coding);
        setIndGroupName(group_name);
        setOpenModalEditIndGroup(true);
    };
    const handleCloseModalEditIndGroup = (imAdd) => {
        let confirmClose = true;
        if (!imAdd) confirmClose = window.confirm('¿Seguro que quieres cerrar? No se guardarán los cambios.');
        if (confirmClose) setOpenModalEditIndGroup(false);
    };

    const [openModalEditInd, setOpenModalEditInd] = useState(false);
    const [indCoding, setIndCoding] = useState('');
    const handleOpenModalEditInd = (coding, groupCoding) => {
        setIndGroupCoding(groupCoding);
        const isNewIndicatorGroup = newIndicatorGroups.some(
            (group) => group.coding === groupCoding
        );
        if (isNewIndicatorGroup) {
            setEditIndicators(newIndicatorGroups.find(group => group.coding === groupCoding).indicators);
        } else {
            const existingGroupIndicators = indicators
                .filter(
                    (indicator) =>
                        indicator.indicatorGroup &&
                        indicator.indicatorGroup.coding === groupCoding
                )
            const newIndicatorsForExistingGroup = indicatorGroups.find(group => group.coding === groupCoding)?.indicators || [];
            setEditIndicators([...existingGroupIndicators, ...newIndicatorsForExistingGroup]);
        }
        setIndCoding(coding);
        setOpenModalEditInd(true);
    };
    const handleCloseModalEditInd = (imAdd) => {
        let confirmClose = true;
        if (!imAdd) confirmClose = window.confirm('¿Seguro que quieres cerrar? No se guardarán los cambios.');
        if (confirmClose) setOpenModalEditInd(false);
    };

    // Manejar cambios en los campos del formulario
    const [fieldUpdated, setFieldUpdated] = useState({
        category: false,
        process: false,
        type: false,
        coding: false,
        process_name: false,
        unit: false,
        version: false,
        approval_date: false
    });

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        if (value !== processData[id]) {
            setFieldUpdated((prevState) => ({ ...prevState, [id]: true }));
            setProcessData((prevProcessData) => ({ ...prevProcessData, [id]: value }));
        }
    };
    const handleCategoryChange = (_event, newValue) => {
        if (newValue !== processData.category) {
            setFieldUpdated((prevState) => ({ ...prevState, category: true }));
            setProcessData(initialData);
            setCodingAux('');
            setProcessData((prevProcessData) => ({ ...prevProcessData, category: newValue || '' }));
        }
    };
    const handleTypeChange = (_event, newValue) => {
        if (newValue !== processData.type) {
            setFieldUpdated((prevState) => ({ ...prevState, type: true }));
            setProcessData((prevProcessData) => ({ ...prevProcessData, type: newValue || '' }));
        }
    };
    const handleProcessChange = (_event, newValue) => {
        if (newValue !== processData.process) {
            setFieldUpdated((prevState) => ({ ...prevState, process: true }));
            setProcessData((prevProcessData) => ({ ...prevProcessData, process: newValue }));
            // Hereda el tipo del padre
            setFieldUpdated((prevState) => ({ ...prevState, type: true }));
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
                linked_documents: ((allDocuments && allDocuments.filter((doc) => doc.process.id === newValue.id)) || []).map((doc) => ({
                    ...doc,
                    isParentDocument: true,
                }))
            }));
        }
    };
    const handleResponsibleChange = (_event, newValue) => {
        if (newValue !== processData.unit) {
            setFieldUpdated((prevState) => ({ ...prevState, unit: true }));
            setProcessData((prevProcessData) => ({ ...prevProcessData, unit: newValue }));
        }
    };
    const handleVersionChange = (e) => {
        const value = e.target.value.replace(/[^0-9.]/g, '');
        if (value !== processData.version) {
            setFieldUpdated((prevState) => ({ ...prevState, version: true, }));
            setProcessData((prevProcessData) => ({ ...prevProcessData, version: value }));
        }
    };
    const handleDateChange = (newValue) => {
        if (newValue !== processData.approval_date) {
            setFieldUpdated((prevState) => ({ ...prevState, approval_date: true }));
            setProcessData((prevData) => ({ ...prevData, approval_date: newValue, }));
        }
    };
    const handleCodingChange = (e) => {
        const value = e.target.value.replace(/[^0-9]/g, '');
        if (value !== codingAux) {
            setFieldUpdated((prevState) => ({ ...prevState, coding: true }));
            setCodingAux(value);
            // Si el campo está vacío, actualizar processData con coding como una cadena vacía
            if (value === '') {
                setProcessData((prevProcessData) => ({
                    ...prevProcessData,
                    coding: ''
                }));
            }
        }
    };

    const addDocumentToProcess = (newDocument) => {
        setNoDocumentsMessage(false);
        setNoDocumentsDisabled(true);
        setDocuments((prevDocuments) => [...prevDocuments, newDocument]);
        setNewDocuments((prevDocuments) => [...prevDocuments, newDocument]);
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
        setNoDocumentsMessage(true);
        setNoDocumentsDisabled(true);
    };
    const updateDocumentToProcess = (updatedDocument) => {
        setDocuments((prevDocuments) =>
            prevDocuments.map((doc) =>
                doc.coding === updatedDocument.coding ? updatedDocument : doc
            )
        );
        const isNewDocument = newDocuments.some(
            (doc) => doc.coding === updatedDocument.coding
        );
        if (isNewDocument) {
            setNewDocuments((prevDocuments) =>
                prevDocuments.map((doc) =>
                    doc.coding === updatedDocument.coding ? updatedDocument : doc
                )
            );
        }
        else {
            setUpdatedDocuments((prevDocuments) => {
                const exists = prevDocuments.some((doc) => doc.coding === updatedDocument.coding);
                if (exists) {
                    return prevDocuments.map((doc) =>
                        doc.coding === updatedDocument.coding ? updatedDocument : doc
                    );
                }
                return [...prevDocuments, updatedDocument];
            });
        }
    };

    const addEvidenceToProcess = (newEvidence) => {
        setNoEvidencesMessage(false);
        setNoEvidencesDisabled(true);
        setEvidences((prevEvidences) => [...prevEvidences, newEvidence]);
        setNewEvidences((prevEvidences) => [...prevEvidences, newEvidence]);
    };
    const handleNoEvidences = () => {
        setNoEvidencesMessage(true);
        setNoEvidencesDisabled(true);
    };
    const updateEvidenceToProcess = (updatedEvidence) => {
        setEvidences((prevEvidences) =>
            prevEvidences.map((evid) =>
                evid.coding === updatedEvidence.coding ? updatedEvidence : evid
            )
        );
        const isNewEvidence = newEvidences.some(
            (evid) => evid.coding === updatedEvidence.coding
        );
        if (isNewEvidence) {
            setNewEvidences((prevEvidences) =>
                prevEvidences.map((evid) =>
                    evid.coding === updatedEvidence.coding ? updatedEvidence : evid
                )
            );
        }
        else {
            setUpdatedEvidences((prevEvidences) => {
                const exists = prevEvidences.some((evid) => evid.coding === updatedEvidence.coding);
                if (exists) {
                    return prevEvidences.map((evid) =>
                        evid.coding === updatedEvidence.coding ? updatedEvidence : evid
                    );
                }
                return [...prevEvidences, updatedEvidence];
            });
        }
    };

    const addIndicatorToProcess = (coding, newIndicator) => {
        setIndicatorGroups((prevIndicatorGroups) =>
            prevIndicatorGroups.map((group) =>
                group.coding === coding
                    ? { ...group, indicators: [...group.indicators || [], newIndicator] }
                    : group
            )
        );

        const isNewIndicatorGroup = newIndicatorGroups.some((group) => group.coding === coding);
        if (isNewIndicatorGroup) {
            setNewIndicatorGroups((prev) =>
                prev.map((group) =>
                    group.coding === coding
                        ? { ...group, indicators: [...group.indicators || [], newIndicator] }
                        : group
                )
            );
        } else {
            const indData = {
                ...newIndicator,
                indicatorGroup: indicatorGroups.find((group) => group.coding === coding),
            };
            setNewIndicators((prevIndicators) => [...prevIndicators, indData]);
        }
    };

    const addIndGroupToProcess = (newIndGroup) => {
        setNoIndicatorsMessage(false);
        setNoIndicatorsDisabled(true);
        setIndicatorGroups((prevIndGroup) => [
            ...prevIndGroup,
            { ...newIndGroup, indicators: [] }
        ]);
        setNewIndicatorGroups((prevIndGroup) => [
            ...prevIndGroup,
            { ...newIndGroup, indicators: [] }
        ]);
    };

    const updateIndGroupToProcess = (updatedIndicatorGroup) => {
        setIndicatorGroups((prevIndGroup) =>
            prevIndGroup.map((group) =>
                group.coding === updatedIndicatorGroup.coding ? updatedIndicatorGroup : group
            )
        );
        const isNewIndicatorGroup = newIndicatorGroups.some(
            (group) => group.coding === updatedIndicatorGroup.coding
        );
        if (isNewIndicatorGroup) {
            setNewIndicatorGroups((prevIndicatorGroups) =>
                prevIndicatorGroups.map((group) =>
                    group.coding === updatedIndicatorGroup.coding ? updatedIndicatorGroup : group
                )
            );
        }
        else {
            setUpdatedIndicatorGroups((prevIndicatorGroups) => {
                const exists = prevIndicatorGroups.some((group) => group.coding === updatedIndicatorGroup.coding);
                if (exists) {
                    return prevIndicatorGroups.map((group) =>
                        group.coding === updatedIndicatorGroup.coding ? updatedIndicatorGroup : group
                    );
                }
                return [...prevIndicatorGroups, updatedIndicatorGroup];
            });
        }
    };

    const handleNoIndicators = () => {
        setNoIndicatorsMessage(true);
        setNoIndicatorsDisabled(true);
    };

    const updateIndicator = (groupCoding, updatedIndicator) => {
        setIndicatorGroups((prevIndicatorGroups) =>
            prevIndicatorGroups.map((group) =>
                group.coding === groupCoding
                    ? { ...group, indicators: (group.indicators || []).map(ind => ind.coding === updatedIndicator.coding ? updatedIndicator : ind) }
                    : group
            )
        );
        const isNewIndicatorGroup = newIndicatorGroups.some((group) => group.coding === groupCoding);
        if (isNewIndicatorGroup) {
            setNewIndicatorGroups((prevIndicatorGroups) =>
                prevIndicatorGroups.map((group) =>
                    group.coding === groupCoding
                        ? {
                            ...group,
                            indicators: (group.indicators || []).map((ind) =>
                                ind.coding === updatedIndicator.coding ? updatedIndicator : ind
                            )
                        }
                        : group
                )
            );
        } else {
            const isNewIndicator = newIndicators.some((ind) => ind.coding === updatedIndicator.coding);
            if (isNewIndicator) {
                const indData = {
                    ...updatedIndicator,
                    indicatorGroup: indicatorGroups.find((group) => group.coding === groupCoding),
                };
                setNewIndicators((prevIndicator) =>
                    prevIndicator.map((ind) =>
                        ind.coding === updatedIndicator.coding ? indData : ind
                    )
                );
            } else {
                setIndicators((prevIndicator) =>
                    prevIndicator.map((ind) =>
                        ind.coding === updatedIndicator.coding ? updatedIndicator : ind
                    )
                );
                setUpdatedIndicators((prevIndicators) => [...prevIndicators, updatedIndicator]);
            }
        }
    };


    const fetchProcesses = async () => {
        try {
            const token = localStorage.getItem('token');
            const databaseName = localStorage.getItem('databaseName');
            const response = await ProcessService.getAllProcesses(databaseName, token);
            setProcesses(response.processList);
        } catch (error) {
            console.error('Error fetching process:', error);
        }
    };
    const fetchUnits = async () => {
        try {
            const token = localStorage.getItem('token');
            const databaseName = localStorage.getItem('databaseName');
            const response = await UnitService.getAllUnits(databaseName, token);
            setUnits(response.unitList);
        } catch (error) {
            console.error('Error fetching unit:', error);
        }
    };
    const fetchDocuments = async () => {
        try {
            const token = localStorage.getItem('token');
            const databaseName = localStorage.getItem('databaseName');
            const response = await DocumentService.getAllDocuments(databaseName, token);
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

    const fetchProcessDataById = async (processId) => {
        try {
            const token = localStorage.getItem('token');
            const databaseName = localStorage.getItem('databaseName');
            const response = await ProcessService.getProcessById(databaseName, processId, token);
            const {
                is_subprocess,
                process_father,
                type,
                coding,
                process_name,
                responsible_unit,
                version,
                approval_date,
                linked_documents,
                linked_evidences,
            } = response.process;
            setDocuments(response.documentList);
            setEvidences(response.evidenceList);
            setIndicatorGroups(response.indicatorGroupList);
            setIndicators(response.indicatorList);
            setProcessData({
                category: is_subprocess ? 'Subproceso' : 'Proceso',
                is_subprocess,
                process_father,
                type,
                coding,
                process_name,
                unit: responsible_unit,
                version,
                linked_documents,
                linked_evidences,
            });
            setProcessData(prev => ({
                ...prev, approval_date: dayjs(approval_date)
            }));
            setNoDocumentsDisabled(true);
            setNoEvidencesDisabled(true);
            setNoIndicatorsDisabled(true);
            if (response.documentList.length > 0) {
                setNoDocumentsMessage(false);
            }
            else {
                setNoDocumentsMessage(true);
            }
            if (response.evidenceList.length > 0) {
                setNoEvidencesMessage(false);
            }
            else {
                setNoEvidencesMessage(true);
            }
            if (response.indicatorGroupList.length > 0) {
                setNoIndicatorsMessage(false);
            }
            else {
                setNoIndicatorsMessage(true);
            }
        } catch (error) {
            console.error('Error fetching unit data:', error);
        }
    };
    useEffect(() => {
        fetchProcessDataById(processId);
    }, [processId]);

    useEffect(() => {
        if (fieldUpdated.category)
            validateFormCategory();
    }, [processData.category, fieldUpdated.category]);
    useEffect(() => {
        if (fieldUpdated.process)
            validateFormprocess();
    }, [processData.process, fieldUpdated.process]);
    useEffect(() => {
        if (fieldUpdated.type)
            validateFormType();
    }, [processData.type, fieldUpdated.type]);
    useEffect(() => {
        if (fieldUpdated.coding)
            validateFormCoding();
    }, [codingAux, fieldUpdated.coding]);
    useEffect(() => {
        if (fieldUpdated.process_name)
            validateFormName();
    }, [processData.process_name, fieldUpdated.process_name]);
    useEffect(() => {
        if (fieldUpdated.unit)
            validateFormUnit();
    }, [processData.unit, fieldUpdated.unit]);
    useEffect(() => {
        if (fieldUpdated.version)
            validateFormVersion();
    }, [processData.version, fieldUpdated.version]);
    useEffect(() => {
        if (fieldUpdated.approval_date)
            validateFormDate();
    }, [processData.approval_date, fieldUpdated.approval_date]);

    const validateFormCategory = () => {
        let errorText = '';
        if (!processData.category.trim()) {
            errorText += 'Es obligatorio seleccionar una categoría.';
        }
        setCategoryErrorMessage(errorText)
    };
    const validateFormprocess = () => {
        let errorText = '';
        if (!processes) {
            errorText += 'No existen procesos, debe existir un proceso para tener subprocesos.';
        } else if (!processData.process) {
            errorText += 'Es obligatorio indicar un proceso responsable.';
        }
        setProcessesErrorMessage(errorText)
        setEnableF(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormType = () => {
        let errorText = '';
        if (!processData.type.trim()) {
            errorText += 'Es obligatorio seleccionar un tipo de proceso.';
        }
        setTypeErrorMessage(errorText)
        setEnableT(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormCoding = () => {
        let errorText = '';
        if (!codingAux.trim()) {
            errorText += 'Es obligatorio indicar un codigo.';
        } else {
            setProcessData((prevProcessData) => ({ ...prevProcessData, coding: (getCodingPrefix() + codingAux.padStart(3, '0')) }));
        }
        setCodingErrorMessage(errorText)
        setVerifyColor('primary');
        setEnableCo(false);
    };
    const validateFormName = () => {
        let errorText = '';
        if (!processData.process_name.trim()) {
            errorText += 'Es obligatorio indicar un nombre.';
        }
        setNameErrorMessage(errorText)
        setEnableN(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormUnit = () => {
        let errorText = '';
        if (!processData.unit) {
            errorText += 'Es obligatorio indicar una unidad responsable.';
        }
        setUnitsErrorMessage(errorText)
        setEnableU(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormVersion = () => {
        let errorText = '';
        if (!processData.version.trim()) {
            errorText += 'Es obligatorio indicar una version.';
        }
        setVersionErrorMessage(errorText)
        setEnableV(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormDate = () => {
        let errorText = '';
        if (!processData.approval_date) {
            errorText += 'Es obligatorio indicar una fecha.';
        }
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

    const deleteDocument = async (document) => {
        const confirmDelete = window.confirm('¿Seguro que quieres borrar el documento?');
        if (confirmDelete) {
            const updatedDocuments = documents.filter(doc => doc !== document);
            setDocuments(updatedDocuments);
            const isNewDocument = newDocuments.some(
                (doc) => doc.coding === document.coding
            );
            if (isNewDocument) {
                const updatedNewDocuments = newDocuments.filter(doc => doc !== document);
                setNewDocuments(updatedNewDocuments);
            }
            else {
                const updatedUpdatedDocuments = updatedDocuments.filter(doc => doc !== document);
                setUpdatedDocuments(updatedUpdatedDocuments);
                setDeletedDocuments((prevDeletedDocuments) => [...prevDeletedDocuments, document]);
            }
            if (updatedDocuments.length === 0 && processData.linked_evidences.length === 0 && processData.linked_documents.length === 0) {
                setNoDocumentsDisabled(false);
            }
        }
    };

    const deleteEvidence = (evidence) => {
        const confirmDelete = window.confirm('¿Seguro que quieres borrar la evidencia?');
        if (confirmDelete) {
            const updatedEvidences = evidences.filter(evid => evid !== evidence);
            setEvidences(updatedEvidences);
            const isNewEvidence = newEvidences.some(
                (evid) => evid.coding === evidence.coding
            );
            if (isNewEvidence) {
                const updatedNewEvidences = newEvidences.filter(evid => evid !== evidence);
                setNewEvidences(updatedNewEvidences);
            }
            else {
                const updatedUpdatedEvidences = updatedEvidences.filter(evid => evid !== evidence);
                setUpdatedEvidences(updatedUpdatedEvidences);
                setDeletedEvidences((prevDeletedEvidences) => [...prevDeletedEvidences, evidence]);
            }
            if (updatedEvidences.length === 0) {
                setNoEvidencesDisabled(false);
            }
        }
    };

    const deleteIndicator = (indicator, groupCoding) => {
        const confirmDelete = window.confirm('¿Seguro que quieres borrar el indicador?');
        if (confirmDelete) {
            setIndicatorGroups((prevIndicatorGroups) =>
                prevIndicatorGroups.map((group) =>
                    group.coding === groupCoding
                        ? {
                            ...group,
                            indicators: (group.indicators || []).filter(ind => ind !== indicator)
                        }
                        : group
                )
            );
            const isNewIndicatorGroup = newIndicatorGroups.some((group) => group.coding === groupCoding);
            if (isNewIndicatorGroup) {
                setNewIndicatorGroups((prevIndicatorGroups) =>
                    prevIndicatorGroups.map((group) =>
                        group.coding === groupCoding
                            ? {
                                ...group,
                                indicators: (group.indicators || []).filter(ind => ind !== indicator)
                            }
                            : group
                    )
                );
            } else {
                const isNewIndicator = newIndicators.some((ind) => ind.coding === indicator.coding);
                if (isNewIndicator) {
                    const updatedNewIndicators = newIndicators.filter(ind => ind.coding !== indicator.coding);
                    setNewIndicators(updatedNewIndicators);
                }
                else {
                    const updatedIndicators = indicators.filter(ind => ind.coding !== indicator.coding);
                    setIndicators(updatedIndicators);
                    const updatedUpdatedIndicators = updatedIndicators.filter(ind => ind.coding !== indicator.coding);
                    setUpdatedIndicators(updatedUpdatedIndicators);
                    setDeletedIndicators((prevDeletedIndicators) => [...prevDeletedIndicators, indicator]);
                }
            }
        }
    };

    const deleteIndicatorGroup = (indicatorGroup) => {
        const confirmDelete = window.confirm('¿Seguro que quieres borrar el grupo de indicadores?');
        if (confirmDelete) {
            const updatedIndicatorGroups = indicatorGroups.filter(indGroup => indGroup !== indicatorGroup);
            setIndicatorGroups(updatedIndicatorGroups);
            const isNewIndicatorGroup = newIndicatorGroups.some(
                (group) => group.coding === indicatorGroup.coding
            );
            if (isNewIndicatorGroup) {
                const updatedNewIndicatorGroups = newIndicatorGroups.filter(group => group !== indicatorGroup);
                setNewIndicatorGroups(updatedNewIndicatorGroups);
            }
            else {
                const updatedUpdatedIndicatorGroups = updatedIndicatorGroups.filter(group => group !== indicatorGroup);
                setUpdatedIndicatorGroups(updatedUpdatedIndicatorGroups);
                setDeletedIndicatorGroups((prevDeletedIndicatorGroups) => [...prevDeletedIndicatorGroups, indicatorGroup]);
            }
            if (updatedIndicatorGroups.length === 0) {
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
            if (updatedDocuments.length === 0 && processData.linked_evidences.length === 0 && documents.length === 0) {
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
            if (updatedEvidences.length === 0 && processData.linked_documents.length === 0 && documents.length === 0) {
                setNoDocumentsDisabled(false);
            }
        }
    };

    const [verifyColor, setVerifyColor] = useState('primary');
    const verifyCoding = async () => {
        if (verifyColor === 'success') return;
        try {
            const token = localStorage.getItem('token');
            const databaseName = localStorage.getItem('databaseName');
            const codingToCheck = processData.coding;
            const response = await ProcessService.checkCoding(databaseName, codingToCheck, token);
            if (response.statusCode === 200) {
                setVerifyColor('error');
                setEnableCo(false);
                setCodingErrorMessage('El código ya existe');
            }
            else if (response.statusCode === 404) {
                setVerifyColor('success');
                setEnableCo(true);
                setCodingErrorMessage('');
            }
        } catch (error) {
            setErrorMessage('Error al comprobar el código');
            console.error(error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Call the register method from UserService
            const token = localStorage.getItem('token');
            const databaseName = localStorage.getItem('databaseName');
            const res = await ProcessService.updateProcess(databaseName, processId, processData, token);
            if (res.error) {
                setErrorMessage(res.error);
            } else {
                // Limpiar errores previos si todo va bien
                setErrorMessage('');

                for (const document of deletedDocuments) {
                    try {
                        await DocumentService.deleteDocument(databaseName, document.id, token);
                    } catch (error) {
                        console.error('Error al eliminar el documento:', error);
                        setErrorMessage('Error al eliminar el documento');
                    }
                }

                for (const document of newDocuments) {
                    const docData = {
                        ...document,
                        process: res.process
                    };
                    try {
                        await DocumentService.addDocument(databaseName, docData, token);
                    } catch (error) {
                        console.error('Error al añadir el documento:', error);
                        setErrorMessage('Error al añadir el documento');
                    }
                }

                for (const document of updatedDocuments) {
                    try {
                        await DocumentService.updateDocument(databaseName, document.id, document, token);
                    } catch (error) {
                        console.error('Error al actualizar el documento:', error);
                        setErrorMessage('Error al actualizar el documento');
                    }
                }

                for (const evidence of deletedEvidences) {
                    try {
                        await EvidenceService.deleteEvidence(databaseName, evidence.id, token);
                    } catch (error) {
                        console.error('Error al eliminar la evidencia:', error);
                        setErrorMessage('Error al eliminar la evidencia');
                    }
                }

                for (const evidence of newEvidences) {
                    const eviData = {
                        ...evidence,
                        process: res.process
                    };

                    try {
                        await EvidenceService.addEvidence(databaseName, eviData, token);
                    } catch (error) {
                        console.error('Error al añadir la evidencia:', error);
                        setErrorMessage('Error al añadir la evidencia');
                    }
                }

                for (const evidence of updatedEvidences) {
                    try {
                        await EvidenceService.updateEvidence(databaseName, evidence.id, evidence, token);
                    } catch (error) {
                        console.error('Error al actualizar la evidencia:', error);
                        setErrorMessage('Error al actualizar la evidencia');
                    }
                }

                for (const indicatorGroup of deletedIndicatorGroups) {
                    try {
                        await IndicatorGroupService.deleteIndicatorGroup(databaseName, indicatorGroup.id, token);
                    } catch (error) {
                        console.error('Error al eliminar el indicador:', error);
                        setErrorMessage('Error al eliminar el indicador');
                    }
                }

                for (const indicatorGroup of newIndicatorGroups) {
                    const indGroupData = {
                        ...indicatorGroup,
                        process: res.process
                    };

                    try {
                        const resGroup = await IndicatorGroupService.addIndicatorGroup(databaseName, indGroupData, token);
                        for (const indicator of indicatorGroup.indicators) {
                            const indData = {
                                ...indicator,
                                indicatorGroup: resGroup.indicatorGroup
                            };

                            try {
                                await IndicatorService.addIndicator(databaseName, indData, token);
                            } catch (error) {
                                console.error('Error al añadir el indicador:', error);
                                setErrorMessage('Error al añadir el indicador');
                            }
                        }
                    } catch (error) {
                        console.error('Error al añadir el indicador:', error);
                        setErrorMessage('Error al añadir el indicador');
                    }
                }

                for (const indicatorGroup of updatedIndicatorGroups) {

                    try {
                        const resGroup = await IndicatorGroupService.updateIndicatorGroup(databaseName, indicatorGroup.id, indicatorGroup, token);
                    } catch (error) {
                        console.error('Error al añadir el indicador:', error);
                        setErrorMessage('Error al añadir el indicador');
                    }
                }

                for (const indicator of deletedIndicators) {
                    try {
                        await IndicatorService.deleteIndicator(databaseName, indicator.id, token);
                    } catch (error) {
                        console.error('Error al eliminar el indicador:', error);
                        setErrorMessage('Error al eliminar el indicador');
                    }
                }

                for (const indicator of newIndicators) {
                    try {
                        await IndicatorService.addIndicator(databaseName, indicator, token);
                    } catch (error) {
                        console.error('Error al añadir el indicador:', error);
                        setErrorMessage('Error al añadir el indicador');
                    }
                }

                for (const indicator of updatedIndicators) {
                    try {
                        await IndicatorService.updateIndicator(databaseName, indicator.id, indicator, token);
                    } catch (error) {
                        console.error('Error al actualizar el indicador:', error);
                        setErrorMessage('Error al actualizar el indicador');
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

    const [categoryErrorMessage, setCategoryErrorMessage] = React.useState('');
    const [processesErrorMessage, setProcessesErrorMessage] = React.useState('');
    const [typeErrorMessage, setTypeErrorMessage] = React.useState('');
    const [codingErrorMessage, setCodingErrorMessage] = React.useState('');
    const [nameErrorMessage, setNameErrorMessage] = React.useState('');
    const [unitsErrorMessage, setUnitsErrorMessage] = React.useState('');
    const [versionErrorMessage, setVersionErrorMessage] = React.useState('');
    const [dateErrorMessage, setDateErrorMessage] = React.useState('');

    const [errorMessage, setErrorMessage] = useState('');

    const [enableF, setEnableF] = useState(true);
    const [enableT, setEnableT] = useState(false);
    const [enableCo, setEnableCo] = useState(true);
    const [enableN, setEnableN] = useState(true);
    const [enableU, setEnableU] = useState(true);
    const [enableV, setEnableV] = useState(true);
    const [enableD, setEnableD] = useState(true);

    return (
        <div className="auth-container">
            <Modal
                id="popupAddDoc"
                open={openModal}
                onClose={() => { handleCloseModal(false) }}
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
                        onClick={() => { handleCloseModal(false) }}
                        sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                        }}
                    >
                        <CloseIcon />
                    </IconButton>
                    <AddDoc processName={processData.process_name} processCoding={processData.coding} processResponsible={processData.unit} handleCloseModal={handleCloseModal} addDocumentToProcess={addDocumentToProcess} documents={documents} />
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                        <Button
                            onClick={() => { handleCloseModal(false) }}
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
                onClose={() => { handleCloseModalLink(false) }}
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
                        onClick={() => { handleCloseModalLink(false) }}
                        sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                        }}
                    >
                        <CloseIcon />
                    </IconButton>

                    <LinkDocEvi processName={processData.process_name} processCoding={processData.coding} handleCloseModal={handleCloseModalLink} linkDocEviToProcess={linkDocEviToProcess} linked_documents={processData.linked_documents} linked_evidences={processData.linked_evidences} />

                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                        <Button
                            onClick={() => { handleCloseModalLink(false) }}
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
                onClose={() => { handleCloseModalEditDoc(false) }}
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
                        onClick={() => { handleCloseModalEditDoc(false) }}
                        sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                        }}
                    >
                        <CloseIcon />
                    </IconButton>
                    <UpdateDoc processName={processData.process_name} processCoding={processData.coding} docCoding={docCoding} handleCloseModal={handleCloseModalEditDoc} updateDocumentToProcess={updateDocumentToProcess} documents={documents} />
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                        <Button
                            onClick={() => { handleCloseModalEditDoc(false) }}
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
                    <AddEvi processName={processData.process_name} processCoding={processData.coding} handleCloseModal={handleCloseModalEvi} addEvidenceToProcess={addEvidenceToProcess} evidences={evidences} />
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
            <Modal
                id="popupUpdateEvi"
                open={openModalEditEvi}
                onClose={() => { handleCloseModalEditEvi(false) }}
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
                        onClick={() => { handleCloseModalEditEvi(false) }}
                        sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                        }}
                    >
                        <CloseIcon />
                    </IconButton>
                    <UpdateEvi processName={processData.process_name} processCoding={processData.coding} evidCoding={evidCoding} handleCloseModal={handleCloseModalEditEvi} updateEvidenceToProcess={updateEvidenceToProcess} evidences={evidences} />
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                        <Button
                            onClick={() => { handleCloseModalEditEvi(false) }}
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
                        width: 1000,
                        bgcolor: 'background.paper',
                        boxShadow: 24,
                        p: 4,
                        borderRadius: '10px',
                        overflow: 'auto',
                        maxHeight: '90vh',
                        maxWidth: '90vw',
                        overflow: 'auto',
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
                    <AddInd indGroupName={indGroupName} indGroupCoding={indGroupCoding} handleCloseModal={handleCloseModalInd} addIndicatorToProcess={addIndicatorToProcess} indicators={addIndicators} />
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
                id="popupAddInd"
                open={openModalIndGroup}
                onClose={() => { handleCloseModalIndGroup(false) }}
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
                        onClick={() => { handleCloseModalIndGroup(false) }}
                        sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                        }}
                    >
                        <CloseIcon />
                    </IconButton>
                    <AddIndGroup processName={processData.process_name} processCoding={processData.coding} handleCloseModal={handleCloseModalIndGroup} addIndGroupToProcess={addIndGroupToProcess} indicatorGroups={indicatorGroups} />
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                        <Button
                            onClick={() => { handleCloseModalIndGroup(false) }}
                            variant="outlined"
                        >
                            Cerrar
                        </Button>
                    </Box>
                </Box>
            </Modal>

            <Modal
                id="popupUpdateIndGroup"
                open={openModalEditIndGroup}
                onClose={() => { handleCloseModalEditIndGroup(false) }}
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
                        onClick={() => { handleCloseModalEditIndGroup(false) }}
                        sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                        }}
                    >
                        <CloseIcon />
                    </IconButton>
                    <UpdateIndGroup processName={processData.process_name} processCoding={processData.coding} indGroupCoding={indGroupCoding} handleCloseModal={handleCloseModalEditIndGroup} updateIndGroupToProcess={updateIndGroupToProcess} indicatorGroups={indicatorGroups} />
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                        <Button
                            onClick={() => { handleCloseModalEditIndGroup(false) }}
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
                onClose={() => { handleCloseModalEditInd(false) }}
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
                        onClick={() => { handleCloseModalEditInd(false) }}
                        sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                        }}
                    >
                        <CloseIcon />
                    </IconButton>
                    <UpdateInd indGroupName={indGroupName} indGroupCoding={indGroupCoding} indCoding={indCoding} handleCloseModal={handleCloseModalEditInd} updateIndicator={updateIndicator} indicators={editIndicators} />
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                        <Button
                            onClick={() => { handleCloseModalEditInd(false) }}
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
                        Actualizar un proceso o subproceso
                        al SAIC {localStorage.getItem('databaseName').match(/(\d{4}_\d{4})$/)[0] || ''}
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
                                    error={categoryErrorMessage}
                                    helperText={categoryErrorMessage}
                                    required
                                    {...params}
                                    id="category"
                                    name="category"
                                    label="Categoría"
                                    color={categoryErrorMessage ? 'error' : 'primary'} />}
                                fullWidth
                                value={processData.category}
                                onChange={handleCategoryChange}
                                disabled={true}
                            />
                        </FormControl>
                        {processData.category === 'Subproceso' && (
                            <FormControl>
                                <Autocomplete
                                    options={processes ? processes.filter(process => !process.is_subprocess) : []}
                                    getOptionLabel={(option) => `${option.coding} ${option.process_name}` || 'Vacio'}
                                    renderInput={(params) => (
                                        <TextField
                                            error={processesErrorMessage}
                                            helperText={processesErrorMessage}
                                            required
                                            {...params}
                                            id="process"
                                            name="process"
                                            label="Proceso padre"
                                            color={processesErrorMessage ? 'error' : 'primary'}
                                        />
                                    )}
                                    fullWidth
                                    disableClearable
                                    value={processData.process}
                                    onChange={handleProcessChange}
                                    disabled={!processes}
                                />
                            </FormControl>
                        )}
                        <FormControl>
                            <Autocomplete
                                options={typeOptions}
                                renderInput={(params) => <TextField
                                    error={typeErrorMessage}
                                    helperText={typeErrorMessage}
                                    required
                                    {...params}
                                    id="type"
                                    name="type"
                                    label="Tipo de proceso"
                                    color={typeErrorMessage ? 'error' : 'primary'} />}
                                fullWidth
                                disabled={true}
                                value={processData.type}
                                onChange={handleTypeChange}
                            />
                        </FormControl>
                        <FormControl fullWidth>
                            <Box display="flex" alignItems="center" height="100%">
                                {enableT && (
                                    <Typography
                                        style={{ marginRight: '8px', display: 'flex', alignItems: 'center' }}
                                    >
                                        {getCodingPrefix()}
                                    </Typography>
                                )}
                                {/*<Stack direction="row" spacing={2} alignItems="center">*/}
                                <TextField
                                    error={codingErrorMessage}
                                    required
                                    id="coding"
                                    name="coding"
                                    label="Codificación"
                                    type="text"
                                    color={codingErrorMessage ? 'error' : 'primary'}
                                    value={processData.coding}
                                    onChange={handleCodingChange}
                                    slotProps={{
                                        htmlInput: {
                                            maxLength: 3,           // Limita a 3 caracteres
                                            pattern: '[0-9]*'      // Solo permite números
                                        }
                                    }}
                                    disabled={!enableT || (verifyColor === 'success')}
                                    fullWidth
                                />
                                {/* <Button
                                        variant="contained"
                                        color={verifyColor}
                                        onClick={verifyCoding}
                                        disabled={!codingAux.trim()}
                                        endIcon={<CheckCircleOutlineIcon />} // Ícono de verificación
                                    >
                                        Verificar
                                    </Button> */}
                                {/* </Stack> */}
                            </Box>
                            {(!enableCo || !enableU) && (
                                < FormHelperText > No se pueden añadir elementos al proceso hasta que no se haya verificado la codificación </FormHelperText>
                            )}
                            {codingErrorMessage && (
                                <Typography
                                    style={{ marginTop: '8px', marginLeft: '14px' }}
                                    variant='caption'
                                    color='error'
                                >
                                    {codingErrorMessage}
                                </Typography>
                            )}
                        </FormControl>


                        <FormControl>
                            <TextField
                                error={nameErrorMessage}
                                helperText={nameErrorMessage}
                                required
                                fullWidth
                                id="process_name"
                                name="process_name"
                                label="Nombre del proceso"
                                variant="outlined"
                                color={nameErrorMessage ? 'error' : 'primary'}

                                value={processData.process_name}
                                onChange={handleInputChange}
                            />
                        </FormControl>
                        <FormControl>
                            <Autocomplete
                                options={units || []}
                                getOptionLabel={(option) => option.unit_name || 'Vacio'}     // modificar el option.username por el .process?name correspondiente
                                renderInput={(params) => <TextField
                                    error={unitsErrorMessage}
                                    helperText={unitsErrorMessage}
                                    required
                                    {...params}
                                    id="unit"
                                    name="unit"
                                    label="Unidad responsable"
                                    color={unitsErrorMessage ? 'error' : 'primary'} />}
                                fullWidth

                                value={processData.unit}
                                onChange={handleResponsibleChange}
                            />
                            {(!enableCo || !enableU) && (
                                < FormHelperText > No se pueden añadir elementos al proceso hasta que no se haya asignado una unidad responsable </FormHelperText>
                            )}
                        </FormControl>
                        <FormControl>
                            <TextField
                                error={versionErrorMessage}
                                helperText={versionErrorMessage}
                                required
                                fullWidth
                                id="version"
                                name="version"
                                label="Versión"
                                variant="outlined"
                                color={versionErrorMessage ? 'error' : 'primary'}

                                value={processData.version}

                                onChange={handleVersionChange}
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
                                            required: true,                 // Campo requerido
                                            error: dateErrorMessage,        // Indica si hay un error
                                            helperText: dateErrorMessage,   // Mensaje de error
                                            id: "approval_date",            // ID del campo de texto
                                            name: "approval_date",          // Nombre del campo de texto
                                            color: dateErrorMessage ? 'error' : 'primary', // Cambia el color según haya error o no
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

                        {Array.isArray(processData.linked_documents) && processData.linked_documents.length > 0 ? (
                            <>
                                {processData.linked_documents.map((document, index) => (
                                    <Box display="flex" alignItems="center" justifyContent="space-between">
                                        <Stack direction="row" spacing={2}>
                                            <AddLinkIcon style={{ backgroundColor: '#d3d3d3', color: '#595959', borderRadius: '50%' }} />
                                            <Typography
                                                sx={{
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                    width: '400px'
                                                }}
                                                variant="body1"
                                                key={index}>
                                                {document.coding} {document.document_name}
                                            </Typography>
                                        </Stack>
                                        <Stack direction="row" spacing={2}>
                                            {document.isParentDocument ? (
                                                <Button
                                                    variant="body2"
                                                    disabled
                                                    style={{ backgroundColor: '#FFA500', color: 'white', borderRadius: '80px' }}
                                                >
                                                    Heredado del padre
                                                </Button>
                                            ) : (
                                                <IconButton
                                                    onClick={() => deleteLinkedDocument(document.id)}
                                                    style={{ backgroundColor: '#d32f2f', color: 'white', borderRadius: '50%' }}
                                                >
                                                    <DeleteForeverOutlinedIcon />
                                                </IconButton>
                                            )}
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
                                            <AddLinkIcon style={{ backgroundColor: '#d3d3d3', color: '#595959', borderRadius: '50%' }} />
                                            <Typography
                                                sx={{
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                    width: '400px'
                                                }}
                                                variant="body1"
                                                key={index}>
                                                {evidence.coding} {evidence.evidence_name}
                                            </Typography>
                                        </Stack>
                                        <Stack direction="row" spacing={2}>
                                            <IconButton
                                                onClick={() => deleteLinkedEvidence(evidence.id)}
                                                disabled={evidence.isParentLinkedEvidence}
                                                style={{ backgroundColor: evidence.isParentLinkedEvidence ? '#d3d3d3' : '#d32f2f', color: evidence.isParentLinkedEvidence ? '#595959' : 'white', borderRadius: '50%' }}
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

                        {Array.isArray(documents) && documents.length > 0 ? (
                            <>
                                {documents.map((document, index) => (
                                    <Box display="flex" alignItems="center" justifyContent="space-between">
                                        <Stack direction="row" spacing={2}>
                                            <AddCircleOutlineIcon style={{ backgroundColor: '#6F6F6F', color: 'white', borderRadius: '50%' }} />
                                            <Typography
                                                sx={{
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                    width: '400px'
                                                }}
                                                variant="body1"
                                                key={index}>
                                                {document.coding} {document.document_name}
                                            </Typography>
                                        </Stack>
                                        <Stack direction="row" spacing={2}>
                                            <IconButton
                                                onClick={() => handleOpenModalEditDoc(document.coding)}
                                                style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                                            >
                                                <EditOutlinedIcon />
                                            </IconButton>

                                            <IconButton
                                                onClick={() => deleteDocument(document)}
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

                        {noDocumentsMessage && (
                            <Typography variant="body1">
                                {noDocumentsMessageText}
                            </Typography>
                        )}

                        <Stack direction="row" spacing={2}>
                            <Tooltip title="Añadir un nuevo documento">
                                <IconButton
                                    onClick={handleOpenModal}
                                    disabled={(!enableCo || !enableU)}
                                    style={{ backgroundColor: (!enableCo || !enableU) ? '#d3d3d3' : '#1976d2', color: (!enableCo || !enableU) ? '#595959' : 'white', borderRadius: '50%' }}
                                >
                                    <AddCircleOutlineIcon />
                                </IconButton>
                            </Tooltip>
                            <Tooltip title="Vincular documentos de referencia">
                                <IconButton
                                    onClick={handleOpenModalLink}
                                    disabled={(!enableCo || !enableU)}
                                    style={{ backgroundColor: (!enableCo || !enableU) ? '#d3d3d3' : '#1976d2', color: (!enableCo || !enableU) ? '#595959' : 'white', borderRadius: '50%' }}
                                >
                                    <AddLinkIcon />
                                </IconButton>
                            </Tooltip>
                            <Tooltip title="Indicar que no hay documentos">
                                <IconButton
                                    onClick={handleNoDocuments}
                                    disabled={noDocumentsDisabled}
                                    style={{
                                        backgroundColor: noDocumentsDisabled ? '#d3d3d3' : '#1976d2', // Fondo azul si está habilitado, gris si está deshabilitado
                                        color: (noDocumentsDisabled) ? '#595959' : 'white',
                                        borderRadius: '50%',
                                    }}
                                >
                                    <DoNotDisturbIcon />
                                </IconButton>
                            </Tooltip>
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
                                            <AddCircleOutlineIcon style={{ backgroundColor: '#6F6F6F', color: 'white', borderRadius: '50%' }} />
                                            <Typography
                                                sx={{
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                    width: '400px'
                                                }}
                                                variant="body1"
                                                key={index}>
                                                {evidence.coding} {evidence.evidence_name}
                                            </Typography>
                                        </Stack>
                                        <Stack direction="row" spacing={2}>
                                            <IconButton
                                                onClick={() => handleOpenModalEditEvi(evidence.coding)}
                                                style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                                            >
                                                <EditOutlinedIcon />
                                            </IconButton>

                                            <IconButton
                                                onClick={() => deleteEvidence(evidence)}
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
                            <Tooltip title="Añadir una nueva evidencia">
                                <IconButton
                                    onClick={handleOpenModalEvi}
                                    disabled={(!enableCo || !enableU)}
                                    style={{ backgroundColor: (!enableCo || !enableU) ? '#d3d3d3' : '#1976d2', color: (!enableCo || !enableU) ? '#595959' : 'white', borderRadius: '50%' }}
                                >
                                    <AddCircleOutlineIcon />
                                </IconButton>
                            </Tooltip>
                            <Tooltip title="Indicar que no hay evidencias">
                                <IconButton
                                    onClick={handleNoEvidences}
                                    disabled={noEvidencesDisabled}
                                    style={{
                                        backgroundColor: noEvidencesDisabled ? '#d3d3d3' : '#1976d2',
                                        color: (noEvidencesDisabled) ? '#595959' : 'white',
                                        borderRadius: '50%',
                                    }}
                                >
                                    <DoNotDisturbIcon />
                                </IconButton>
                            </Tooltip>
                        </Stack>

                        <Stack direction="row">
                            <Typography variant="body1" style={{ color: 'red', marginRight: '5px' }}>
                                *
                            </Typography>
                            <Typography variant="body1" style={{ marginRight: '10px' }}>
                                Grupo de Indicadores:
                            </Typography>
                        </Stack>
                        {Array.isArray(indicatorGroups) && indicatorGroups.length > 0 ? (
                            <>
                                {indicatorGroups.map((indicatorGroup, index) => (
                                    <Box display="flex" flexDirection="column" key={index}>
                                        <Box display="flex" alignItems="center" justifyContent="space-between">
                                            <Stack direction="row" spacing={2}>
                                                <AddCircleOutlineIcon style={{ backgroundColor: '#6F6F6F', color: 'white', borderRadius: '50%' }} />
                                                <Typography
                                                    sx={{
                                                        whiteSpace: 'nowrap',
                                                        overflow: 'hidden',
                                                        textOverflow: 'ellipsis',
                                                        width: '400px'
                                                    }}
                                                    variant="body1">
                                                    {indicatorGroup.coding} {indicatorGroup.indicator_group_name}
                                                </Typography>
                                            </Stack>
                                            <Stack direction="row" spacing={2}>
                                                <Tooltip title="Añadir un nuevo indicador">
                                                    <IconButton
                                                        onClick={() => handleOpenModalInd(indicatorGroup.coding, indicatorGroup.indicator_group_name)}
                                                        style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                                                    >
                                                        <AddCircleOutlineIcon />
                                                    </IconButton>
                                                </Tooltip>
                                                <IconButton
                                                    onClick={() => handleOpenModalEditIndGroup(indicatorGroup.coding, indicatorGroup.indicator_group_name)}
                                                    style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                                                >
                                                    <EditOutlinedIcon />
                                                </IconButton>

                                                <IconButton
                                                    onClick={() => deleteIndicatorGroup(indicatorGroup)}
                                                    style={{ backgroundColor: '#d32f2f', color: 'white', borderRadius: '50%' }}
                                                >
                                                    <DeleteForeverOutlinedIcon />
                                                </IconButton>
                                            </Stack>
                                        </Box>

                                        {Array.isArray(indicatorGroup.indicators) && indicatorGroup.indicators.length > 0 ? (
                                            <>
                                                {indicatorGroup.indicators.map((indicator, indicatorIndex) => (
                                                    <Box display="flex" flexDirection="column" key={indicatorIndex} style={{ marginTop: '8px' }}>
                                                        <Box display="flex" alignItems="center" justifyContent="space-between">
                                                            <Stack direction="row" spacing={2}>
                                                                <ul></ul>
                                                                <AddCircleOutlineIcon style={{ backgroundColor: '#6F6F6F', color: 'white', borderRadius: '50%' }} />
                                                                <Typography variant="body2">
                                                                    ---
                                                                </Typography>
                                                                <Typography
                                                                    sx={{
                                                                        whiteSpace: 'nowrap',
                                                                        overflow: 'hidden',
                                                                        textOverflow: 'ellipsis',
                                                                        width: '315px'
                                                                    }}
                                                                    variant="body2">
                                                                    {indicator.coding} {indicator.indicator_name}
                                                                </Typography>
                                                            </Stack>
                                                            <Stack direction="row" spacing={2}>
                                                                <IconButton
                                                                    onClick={() => handleOpenModalEditInd(indicator.coding, indicatorGroup.coding)}
                                                                    style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                                                                >
                                                                    <EditOutlinedIcon />
                                                                </IconButton>

                                                                <IconButton
                                                                    onClick={() => deleteIndicator(indicator, indicatorGroup.coding)}
                                                                    style={{ backgroundColor: '#d32f2f', color: 'white', borderRadius: '50%' }}
                                                                >
                                                                    <DeleteForeverOutlinedIcon />
                                                                </IconButton>
                                                            </Stack>
                                                        </Box>
                                                    </Box>
                                                ))}
                                            </>
                                        ) : (
                                            <></>
                                        )}

                                        {Array.isArray(indicators) && indicators.length > 0 ? (
                                            <>
                                                {indicators
                                                    .filter(
                                                        (indicator) =>
                                                            indicator.indicatorGroup &&
                                                            indicator.indicatorGroup.coding === indicatorGroup.coding
                                                    )
                                                    .map((indicator, indicatorIndex) => (
                                                        <Box display="flex" flexDirection="column" key={indicatorIndex} style={{ marginTop: '8px' }}>
                                                            <Box display="flex" alignItems="center" justifyContent="space-between">
                                                                <Stack direction="row" spacing={2}>
                                                                    <ul></ul>
                                                                    <AddCircleOutlineIcon style={{ backgroundColor: '#6F6F6F', color: 'white', borderRadius: '50%' }} />
                                                                    <Typography variant="body2">
                                                                        ---
                                                                    </Typography>
                                                                    <Typography
                                                                        sx={{
                                                                            whiteSpace: 'nowrap',
                                                                            overflow: 'hidden',
                                                                            textOverflow: 'ellipsis',
                                                                            width: '315px'
                                                                        }}
                                                                        variant="body2">
                                                                        {indicator.coding} {indicator.indicator_name}
                                                                    </Typography>
                                                                </Stack>
                                                                <Stack direction="row" spacing={2}>
                                                                    <IconButton
                                                                        onClick={() => handleOpenModalEditInd(indicator.coding, indicatorGroup.coding)}
                                                                        style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                                                                    >
                                                                        <EditOutlinedIcon />
                                                                    </IconButton>

                                                                    <IconButton
                                                                        onClick={() => deleteIndicator(indicator, indicatorGroup.coding)}
                                                                        style={{ backgroundColor: '#d32f2f', color: 'white', borderRadius: '50%' }}
                                                                    >
                                                                        <DeleteForeverOutlinedIcon />
                                                                    </IconButton>
                                                                </Stack>
                                                            </Box>
                                                        </Box>
                                                    ))}
                                            </>
                                        ) : (
                                            <></>
                                        )}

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
                            <Tooltip title="Añadir un nuevo grupo de indicadores">
                                <IconButton
                                    onClick={handleOpenModalIndGroup}
                                    disabled={(!enableCo || !enableU)}
                                    style={{ backgroundColor: (!enableCo || !enableU) ? '#d3d3d3' : '#1976d2', color: (!enableCo || !enableU) ? '#595959' : 'white', borderRadius: '50%' }}
                                >
                                    <AddCircleOutlineIcon />
                                </IconButton>
                            </Tooltip>
                            <Tooltip title="Indicar que no hay indicadores">
                                <IconButton
                                    onClick={handleNoIndicators}
                                    disabled={noIndicatorsDisabled}
                                    style={{
                                        backgroundColor: noIndicatorsDisabled ? '#d3d3d3' : '#1976d2',
                                        color: (noIndicatorsDisabled) ? '#595959' : 'white',
                                        borderRadius: '50%',
                                    }}
                                >
                                    <DoNotDisturbIcon />
                                </IconButton>
                            </Tooltip>
                        </Stack>

                        {(!noDocumentsDisabled || !noEvidencesDisabled || !noIndicatorsDisabled) && (
                            < FormHelperText >Es obligatorio indicar el estado de los elementos, ya sea agregando elementos o especificando si no hay elementos presentes.</FormHelperText>
                        )}
                        <FormControl>
                            {errorMessage && <Typography color="error">{errorMessage}</Typography>}
                        </FormControl>

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            onClick={handleSubmit}
                            disabled={!enableCo || !enableN || !enableU || !enableV || !enableD || !noDocumentsDisabled || !noEvidencesDisabled || !noIndicatorsDisabled}
                        >
                            Actualizar Proceso
                        </Button>
                    </Box>
                </Card>
            </SignInContainer>
        </div>
    );
};

export default UpdateProcessPage;