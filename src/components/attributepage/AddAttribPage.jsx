import { useState, useEffect } from 'react';
import ProcessService from '../service/ProcessService';
import DocumentService from '../service/DocumentService';
import EvidenceService from '../service/EvidenceService';
import IndicatorService from '../service/IndicatorService';
import IndicatorGroupService from '../service/IndicatorGroupService';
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
import FormControl from '@mui/material/FormControl';

import * as React from 'react';


import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import DoNotDisturbIcon from '@mui/icons-material/DoNotDisturb';
import { IconButton, Modal } from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteForeverOutlinedIcon from '@mui/icons-material/DeleteForeverOutlined';

import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Close';

import CloseIcon from '@mui/icons-material/Close';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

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
    coding: '',
    description: '',
    position: ''
}

function AddProcessPage() {
    const navigate = useNavigate();

    const positionOptions = ['primero', 'segundo', 'tercero'];
    const [attribData, setAttribData] = useState(initialData);

    const [executionCount, setExecutionCount] = useState(0);

    const [noValuesMessage, setNoValuesMessage] = useState(false);
    const [noValuesDisabled, setNoValuesDisabled] = useState(false);
    const [values, setValues] = useState([]);
    const noValuesMessageText = 'Este atributo no tiene valores asociados.';

    const [openModal, setOpenModal] = useState(false);

    const handleOpenModal = () => {
        setOpenModal(true);
    };
    const handleCloseModal = (imAdd) => {
        let confirmClose = true;
        if (!imAdd) confirmClose = window.confirm('¿Seguro que quieres cerrar? No se guardarán los cambios.');
        if (confirmClose) setOpenModal(false);
    };

    const [openModalEditValue, setOpenModalEditValue] = useState(false);
    const [attribCoding, setAttribCoding] = useState('');
    const handleOpenModalEditValue = (coding) => {
        setAttribCoding(coding);
        setOpenModalEditValue(true);
    };
    const handleCloseModalEditValue = (imAdd) => {
        let confirmClose = true;
        if (!imAdd) confirmClose = window.confirm('¿Seguro que quieres cerrar? No se guardarán los cambios.');
        if (confirmClose) setOpenModalEditValue(false);
    };

    // Manejar cambios en los campos del formulario
    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setAttribData((prevAttribData) => ({ ...prevAttribData, [id]: value }));
    };

    const handlePositionChange = (_event, newValue) => {
        setAttribData((prevAttribData) => ({
            ...prevAttribData,
            position: newValue || ''
        }));
    };

    const addValueToAttribute = (newDocument) => {
        setNoValuesMessage(false);
        setNoValuesDisabled(true);
        setValues((prev) => [...prev, newDocument]);
    };
    const handleNoValue = () => {
        // Mostrar el mensaje al hacer clic en el botón
        setNoValuesMessage(true);
        setNoValuesDisabled(true);
    };
    const updateValueToAttribute = (updatedDocument) => {
        setValues((prev) =>
            prev.map((doc) =>
                doc.coding === updatedDocument.coding ? updatedDocument : doc
            )
        );
    };

    const fetchUnits = async () => {
        /*try {
            const token = localStorage.getItem('token');
            const response = await UnitService.getAllUnits(token);
            setUnits(response.unitList);
        } catch (error) {
            console.error('Error fetching unit:', error);
        }*/
    };

    useEffect(() => {
        fetchUnits();
    }, []);

    useEffect(() => {
        if (executionCount < 6) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormCoding();
    }, [attribData.coding]);
    useEffect(() => {
        if (executionCount < 6) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormDescription();
    }, [attribData.description]);
    useEffect(() => {
        if (executionCount < 6) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormPosition();
    }, [attribData.position]);

    const validateFormCoding = () => {
        let errorText = '';
        if (!attribData.coding.trim()) {
            errorText += 'Es obligatorio indicar un codigo.';
        }
        setCodingErrorMessage(errorText)
        setEnableC(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormDescription = () => {
        let errorText = '';
        if (!attribData.description.trim()) {
            errorText += 'Es obligatorio indicar una descripción.';
        }
        setDescriptionErrorMessage(errorText)
        setEnableD(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormPosition = () => {
        let errorText = '';
        if (!attribData.position.trim()) {
            errorText += 'Es obligatorio indicar una posición en la lista para el atributo.';
        }
        setPositionErrorMessage(errorText)
        setEnableP(!errorText); // Habilita el botón si no hay mensajes de error
    };

    const deleteValue = async (value) => {
        const confirmDelete = window.confirm('¿Seguro que quieres borrar el atributo?');
        if (confirmDelete) {
            const updatedDocuments = values.filter(doc => doc !== value);
            setValues(updatedDocuments);
            if (updatedDocuments.length === 0 && attribData.linked_evidences.length === 0 && attribData.linked_documents.length === 0) {
                setNoValuesDisabled(false);
            }
        }
    };

    const [valueAux, setValueAux] = useState('');
    const verifyValue = async () => {
        setValueAux('');
        setValues((prev) => [...prev, valueAux]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        return;
        try {
            // Call the register method from UserService
            const token = localStorage.getItem('token');
            const res = await ProcessService.addProcess(attribData, token);
            if (res.error) {
                setErrorMessage(res.error);
            } else {
                // Limpiar errores previos si todo va bien
                setErrorMessage('');

                for (const value of values) {
                    const docData = {
                        ...value,
                        process: res.process
                    };
                    try {
                        await DocumentService.addDocument(docData, token);
                    } catch (error) {
                        console.error('Error al añadir atributo:', error);
                        setErrorMessage('Error al añadir el atributo');
                    }
                }

                setAttribData(initialData);
                navigate('/admin/attrib-management');
            }
        } catch (error) {
            setErrorMessage('Error al registrar el usuario');
            console.error(error);
        }
    };

    const [positionErrorMessage, setPositionErrorMessage] = React.useState('');
    const [codingErrorMessage, setCodingErrorMessage] = React.useState('');
    const [valuesErrorMessage, setValuesErrorMessage] = React.useState('');
    const [descriptionErrorMessage, setDescriptionErrorMessage] = React.useState('');

    const [errorMessage, setErrorMessage] = useState('');

    const [enableC, setEnableC] = useState(false);
    const [enableD, setEnableD] = useState(false);
    const [enableP, setEnableP] = useState(false);



    const [editIndex, setEditIndex] = useState(null); // índice del valor en edición
    const [editValue, setEditValue] = useState(""); // valor actual en edición

    const handleEditClick = (index) => {
        setEditIndex(index); // activa modo edición para el índice específico
        setEditValue(values[index]); // carga el valor en edición
    };

    const handleSaveClick = () => {
        const updatedValues = [...values];
        updatedValues[editIndex] = editValue; // actualiza el valor en la lista
        setValues(updatedValues);
        setEditIndex(null); // desactiva el modo edición
        setEditValue("");
    };

    const handleCancelClick = () => {
        setEditIndex(null); // cancela la edición
        setEditValue("");
    };

    const handleDeleteClick = (index) => {
        const updatedValues = values.filter((_, i) => i !== index); // elimina el valor seleccionado
        setValues(updatedValues);
    };

    return (
        <div className="auth-container">
            <CssBaseline enableColorScheme />
            <SignInContainer direction="column" justifyContent="space-between">
                <Card variant="outlined">
                    <Typography
                        component="h1"
                        variant="h4"
                        textAlign="center"
                        sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
                    >
                        Añadir un atributo al SAIC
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
                            <TextField
                                error={codingErrorMessage}
                                helperText={codingErrorMessage}
                                required
                                fullWidth
                                id="coding"
                                name="coding"
                                label="Codigo del Atributo"
                                variant="outlined"
                                color={codingErrorMessage ? 'error' : 'primary'}
                                value={attribData.coding}
                                onChange={(e) => {
                                    setAttribData((prevAttribData) => ({ ...prevAttribData, coding: (e.target.value.replace(/[^A-Z-]/g, '')) }));
                                }}
                                slotProps={{
                                    htmlInput: {
                                        maxLength: 5,
                                        pattern: '[a-z]?',     // Solo permite números
                                    }
                                }}
                            />
                        </FormControl>
                        <FormControl>
                            <TextField
                                error={descriptionErrorMessage}
                                helperText={descriptionErrorMessage}
                                required
                                fullWidth
                                id="description"
                                name="description"
                                label="Descripción del Atributo"
                                variant="outlined"
                                color={descriptionErrorMessage ? 'error' : 'primary'}
                                multiline
                                rows={4}

                                value={attribData.description}
                                onChange={handleInputChange}
                            />
                        </FormControl>

                        <Box display="flex" alignItems="center" height="100%"> {/* Asegura que Box tiene alineación centrada */}
                            <Typography variant="body1" style={{ color: 'red', marginRight: '5px', display: 'flex', alignItems: 'center' }}>
                                *
                            </Typography>
                            <Typography variant="body1" style={{ marginRight: '10px', display: 'flex', alignItems: 'center' }}>
                                Valores posibles:
                            </Typography>
                            <Stack direction="row" spacing={2} alignItems="center"> {/* Añadido alignItems="center" en Stack */}
                                <TextField
                                    error={valuesErrorMessage}
                                    required
                                    id="value"
                                    name="value"
                                    label="Valor"
                                    type="text"
                                    color={valuesErrorMessage ? 'error' : 'primary'}
                                    value={valueAux}
                                    onChange={(e) => { setValueAux(e.target.value) }}
                                    disabled={!enableC}
                                />
                                <Button
                                    variant="contained"
                                    onClick={verifyValue}
                                    disabled={!valueAux.trim()}
                                    endIcon={<CheckCircleOutlineIcon />} // Ícono de verificación
                                >
                                    Añadir
                                </Button>
                            </Stack>
                        </Box>

                        {noValuesMessage && (
                            <Typography variant="body1">
                                {noValuesMessageText}
                            </Typography>
                        )}


                        <Box>
                            {values.map((value, index) => (
                                <>
                                    {editIndex === index ? (
                                        <Box display="flex" alignItems="center" justifyContent="space-between" key={index} mb={1}>
                                            <Stack direction="row" spacing={2}>
                                                <TextField
                                                    width="2000px"
                                                    value={editValue}
                                                    onChange={(e) => setEditValue(e.target.value)}
                                                    size="small"
                                                />
                                                <IconButton onClick={handleSaveClick} color="primary">
                                                    <SaveIcon />
                                                </IconButton>
                                                <IconButton onClick={handleCancelClick} color="secondary">
                                                    <CancelIcon />
                                                </IconButton>
                                            </Stack>
                                            <Stack direction="row" spacing={2}>
                                                <IconButton
                                                   disabled
                                                   style={{ backgroundColor: '#d3d3d3', color: 'white', borderRadius: '50%' }}
                                                >
                                                    <EditOutlinedIcon />
                                                </IconButton>
                                                <IconButton
                                                    disabled
                                                    style={{ backgroundColor: '#d3d3d3', color: 'white', borderRadius: '50%' }}
                                                >
                                                    <DeleteForeverOutlinedIcon />
                                                </IconButton>
                                            </Stack>
                                        </Box>
                                    ) : (
                                        <Box display="flex" alignItems="center" justifyContent="space-between" key={index} mb={1}>
                                            <Stack direction="row" spacing={2}>
                                                <Typography
                                                    sx={{
                                                        whiteSpace: 'nowrap',
                                                        overflow: 'hidden',
                                                        textOverflow: 'ellipsis',
                                                        width: '400px'
                                                    }}
                                                    style={{ marginLeft: '14px', marginTop: '0.5px' }}
                                                    variant="body1"
                                                >
                                                    {value}
                                                </Typography>
                                            </Stack>
                                            <Stack direction="row" spacing={2}>
                                                <IconButton
                                                    onClick={() => handleEditClick(index)}
                                                    style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                                                >
                                                    <EditOutlinedIcon />
                                                </IconButton>
                                                <IconButton
                                                    onClick={() => deleteValue(value)}
                                                    style={{ backgroundColor: '#d32f2f', color: 'white', borderRadius: '50%' }}
                                                >
                                                    <DeleteForeverOutlinedIcon />
                                                </IconButton>
                                            </Stack>
                                        </Box>
                                    )}
                                </>
                            ))}
                        </Box>


                        <FormControl>
                            <Autocomplete
                                options={['Inicio', ...positionOptions, 'Final']}
                                renderInput={(params) => <TextField
                                    error={positionErrorMessage}
                                    helperText={positionErrorMessage}
                                    required
                                    {...params}
                                    id="position"
                                    name="position"
                                    label="Posición en lista (después de)"
                                    color={positionErrorMessage ? 'error' : 'primary'} />}
                                fullWidth

                                value={attribData.position}
                                onChange={handlePositionChange}
                            />
                        </FormControl>

                        <FormControl>
                            {errorMessage && <Typography color="error">{errorMessage}</Typography>}
                        </FormControl>

                        <Button
                            position="submit"
                            fullWidth
                            variant="contained"
                            onClick={handleSubmit}
                            disabled={!enableC || !enableD || !enableP || !noValuesDisabled}
                        >
                            Añadir atributo
                        </Button>
                    </Box>
                </Card>
            </SignInContainer>
        </div>
    );
};

export default AddProcessPage;