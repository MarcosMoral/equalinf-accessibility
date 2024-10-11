import { useState, useEffect } from 'react';
import UserService from '../service/UserService';
import DocumentService from '../service/DocumentService';

import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import { Typography } from "@mui/material";
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl'

//
import * as React from 'react';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import FormLabel from '@mui/material/FormLabel';
//

import Grid from '@mui/material/Grid2';

const initialData = {
    type: '',
    coding: '',
    attributes: '',
    document_name: '',
    description: '',
    user: null
}

function AddDoc({ processCoding, handleCloseModal, addDocumentToProcess }) {
    const typeOptions = ['Documento', 'Enlace web'];
    const [docData, setDocData] = useState(initialData);

    const [executionCount, setExecutionCount] = useState(0); // Inicializamos el contador

    const [users, setUsers] = useState([]);

    const [codingAuxN, setCodingAuxN] = useState('');
    const [codingAuxL, setCodingAuxL] = useState('');

    const [attributesAux, setAttributesAux] = useState({
        'UU': false,
        'YY-ZZ': false,
        'TT': false,
        'SS': false,
        'AA': false,
        'XX': false,
        'EE': false,
        'MM': false,
        'YY': false,
        'II': false,
        'PP': false
    });

    // Manejar cambios en los campos del formulario
    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setDocData((prevDocData) => ({ ...prevDocData, [id]: value }));
    };
    const handleTypeChange = (_event, newValue) => {

        setDocData((prevDocData) => ({
            ...prevDocData,
            type: newValue || ''
        }));
        if (newValue === 'Enlace web') {
            setEnableC(true);
            setDocData((prevDocData) => ({
                ...prevDocData,
                coding: ''
            }));
        }
        else {
            setEnableC(false);
        }

    };
    const handleResponsibleChange = (_event, newValue) => {
        setDocData((prevDocData) => ({
            ...prevDocData,
            user: newValue
        }));
    };
    const handleAttributesAuxChange = (e) => {
        setAttributesAux((prevAttributesAux) => ({
            ...prevAttributesAux,
            [e.target.name]: e.target.checked
        }));
    }

    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem('token'); // Retrieve the token from localStorage
            const response = await UserService.getAllUsers(token);
            setUsers(response.userList); // Assuming the list of users is under the key 'userList'
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    };
    useEffect(() => {
        fetchUsers();
    }, []);

    useEffect(() => {
        if (executionCount < 8) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormType();
    }, [docData.type]);
    useEffect(() => {
        if (executionCount < 8) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormCoding();
    }, [codingAuxN, codingAuxL]);
    useEffect(() => {
        validateFormAttrib();
    }, [attributesAux]);
    useEffect(() => {
        if (executionCount < 8) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormName();
    }, [docData.document_name]);
    useEffect(() => {
        if (executionCount < 8) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormUser();
    }, [docData.user]);

    const validateFormType = () => {
        let errorText = '';
        if (!docData.type.trim()) {
            errorText += 'Es obligatorio seleccionar un tipo de proceso.';
            setTypeError(true)
        } else { setTypeError(false) }
        setTypeErrorMessage(errorText)
        setEnableT(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormCoding = () => {
        let errorText = '';
        if (!codingAuxN.trim()) {
            errorText += 'Es obligatorio indicar un Codigo.';
            setCodingError(true)
        } else {
            setCodingError(false)
            if (Object.keys(attributesAux).filter(key => attributesAux[key]).length === 0) {
                setDocData((prevDocData) => ({ ...prevDocData, coding: (processCoding + "(" + codingAuxN.padStart(2, '0') + codingAuxL + ")") }));
            } else {
                setDocData((prevDocData) => ({ ...prevDocData, coding: (processCoding + "(" + codingAuxN.padStart(2, '0') + codingAuxL + ")[" + getSelectedAttributes() + "]") }));
            };
            //setDocData((prevDocData) => ({ ...prevDocData, coding: (processCoding + "(" + codingAuxN.padStart(2, '0') + codingAuxL + ")") }));
        }
        setCodingErrorMessage(errorText)
        setEnableC(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormAttrib = () => {
        if (Object.keys(attributesAux).filter(key => attributesAux[key]).length === 0) {
            setDocData((prevDocData) => ({ ...prevDocData, coding: (processCoding + "(" + codingAuxN.padStart(2, '0') + codingAuxL + ")") }));
        } else {
            setDocData((prevDocData) => ({ ...prevDocData, coding: (processCoding + "(" + codingAuxN.padStart(2, '0') + codingAuxL + ")[" + getSelectedAttributes() + "]") }));
        };
        setDocData((prevDocData) => ({ ...prevDocData, attributes: (getSelectedAttributes()) }));
    };
    const validateFormName = () => {
        let errorText = '';
        if (!docData.document_name.trim()) {
            errorText += 'Es obligatorio indicar un nombre.';
            setNameError(true)
        } else { setNameError(false) }
        setNameErrorMessage(errorText)
        setEnableN(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormUser = () => {
        let errorText = '';
        if (!docData.user) {
            errorText += 'Es obligatorio indicar un Responsable.';
            setUserError(true)
        } else { setUserError(false) }
        setUserErrorMessage(errorText)
        setEnableU(!errorText); // Habilita el botón si no hay mensajes de error
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            console.log("Data sended:", docData);
            // Call the register method from UserService
            const token = localStorage.getItem('token');
            const res = await DocumentService.addDocument(docData, token);
            console.log(res);
            if (res.error) {
                setErrorMessage(res.error);
            } else {
                // Limpiar errores previos si todo va bien
                setErrorMessage('');
                // Clear the form fields after successful registration
                setDocData(initialData);
                // Cerrar popup y devolver el res al AddProcess
                if (res.document) {
                    addDocumentToProcess(res.document);
                }
                handleCloseModal();
            }
        } catch (error) {
            setErrorMessage('Error al registrar el usuario');
            console.error(error);
        }
    };

    const [typeError, setTypeError] = React.useState(false);
    const [typeErrorMessage, setTypeErrorMessage] = React.useState('');
    const [codingError, setCodingError] = React.useState(false);
    const [codingErrorMessage, setCodingErrorMessage] = React.useState('');
    const [nameError, setNameError] = React.useState(false);
    const [nameErrorMessage, setNameErrorMessage] = React.useState('');
    const [userError, setUserError] = React.useState(false);
    const [userErrorMessage, setUserErrorMessage] = React.useState('');


    const [errorMessage, setErrorMessage] = useState('');

    const [enableT, setEnableT] = useState(false);
    const [enableC, setEnableC] = useState(false);
    const [enableN, setEnableN] = useState(false);
    const [enableU, setEnableU] = useState(false);

    const getSelectedAttributes = () => {
        return Object.keys(attributesAux).filter(key => attributesAux[key]).join('-');
    };

    return (
        <Grid container spacing={2}>
            <Typography
                component="h1"
                variant="h4"
                textAlign="center"
                sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}

            >
                Añadir Documento de Referencia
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
                        options={typeOptions}
                        renderInput={(params) => <TextField
                            error={typeError}
                            helperText={typeErrorMessage}
                            required
                            {...params}
                            id="type"
                            name="type"
                            label="Tipo de Documento"
                            color={typeError ? 'error' : 'primary'} />}
                        fullWidth

                        value={docData.type}
                        onChange={handleTypeChange}
                    />
                </FormControl>
                {docData.type === 'Documento' && (
                    <FormControl>
                        <Box display="flex" alignItems="center">
                            {enableT && (
                                <Typography
                                    style={{ marginRight: '8px' }} // Espacio entre Typography y TextField
                                >
                                    {processCoding}
                                </Typography>
                            )}
                            <TextField
                                error={codingError}
                                required
                                id="coding"
                                name="coding"
                                label="Codificación"
                                type="text"
                                color={codingError ? 'error' : 'primary'}
                                value={codingAuxN}
                                onChange={(e) => { setCodingAuxN(e.target.value.replace(/[^0-9]/g, '')) }}
                                slotProps={{
                                    htmlInput: {
                                        maxLength: 2,           // Limita a 3 caracteres
                                        pattern: '[0-9]*',     // Solo permite números
                                    }
                                }}
                                disabled={!enableT}
                                sx={{ width: '128px' }}
                            />
                            <TextField style={{ marginLeft: '8px' }}
                                id="coding"
                                name="coding"
                                label="letra (opcional)"
                                type="text"
                                value={codingAuxL}
                                onChange={(e) => {
                                    setCodingAuxL(e.target.value.replace(/[^a-zA-Z]/g, ''))
                                }}
                                slotProps={{
                                    htmlInput: {
                                        maxLength: 1,           // Limita a 3 caracteres
                                        pattern: '[a-zA-Z]?',     // Solo permite números
                                    }
                                }}
                                disabled={!enableT}
                                sx={{ width: '136px' }}
                            />
                            <Typography style={{ marginLeft: '8px' }} >
                                {getSelectedAttributes()}
                            </Typography>
                        </Box>
                        {codingError && (
                            <Typography
                                style={{ marginTop: '8px', marginLeft: '14px' }} // Espacio entre Typography y TextField
                                variant='caption'
                                color='error'
                            >
                                {codingErrorMessage}
                            </Typography>
                        )}
                    </FormControl>
                )}
                {docData.type === 'Documento' && (
                    <FormControl component="fieldset">
                        <FormLabel component="legend">Listado de atributos</FormLabel>
                        <FormGroup>
                            <Box
                                sx={{
                                    display: 'flex',
                                    flexWrap: 'wrap'
                                }}
                            >
                                <FormControlLabel
                                    control={<Checkbox checked={attributesAux.universidad} onChange={handleAttributesAuxChange} name="UU" />}
                                    label="UU: universidad"
                                />
                                <FormControlLabel
                                    control={<Checkbox checked={attributesAux.curso_académico} onChange={handleAttributesAuxChange} name="YY-ZZ" />}
                                    label="YY-ZZ: curso académico"
                                />
                                <FormControlLabel
                                    control={<Checkbox checked={attributesAux.título} onChange={handleAttributesAuxChange} name="TT" />}
                                    label="TT: título"
                                />
                                <FormControlLabel
                                    control={<Checkbox checked={attributesAux.semestre} onChange={handleAttributesAuxChange} name="SS" />}
                                    label="SS: semestre"
                                />
                                <FormControlLabel
                                    control={<Checkbox checked={attributesAux.asignatura} onChange={handleAttributesAuxChange} name="AA" />}
                                    label="AA: asignatura"
                                />
                                <FormControlLabel
                                    control={<Checkbox checked={attributesAux.acción} onChange={handleAttributesAuxChange} name="XX" />}
                                    label="XX: acción"
                                />
                                <FormControlLabel
                                    control={<Checkbox checked={attributesAux.estudiante} onChange={handleAttributesAuxChange} name="EE" />}
                                    label="EE: estudiante"
                                />
                                <FormControlLabel
                                    control={<Checkbox checked={attributesAux.programa_de_movilidad} onChange={handleAttributesAuxChange} name="MM" />}
                                    label="MM: programa de movilidad"
                                />
                                <FormControlLabel
                                    control={<Checkbox checked={attributesAux.año} onChange={handleAttributesAuxChange} name="YY" />}
                                    label="YY: año"
                                />
                                <FormControlLabel
                                    control={<Checkbox checked={attributesAux.indicador} onChange={handleAttributesAuxChange} name="II" />}
                                    label="II: indicador"
                                />
                                <FormControlLabel
                                    control={<Checkbox checked={attributesAux.proceso_SAIC} onChange={handleAttributesAuxChange} name="PP" />}
                                    label="PP: proceso SAIC"
                                />
                            </Box>
                        </FormGroup>
                    </FormControl>
                )}
                <FormControl>
                    <TextField
                        error={nameError}
                        helperText={nameErrorMessage}
                        required
                        fullWidth
                        id="document_name"
                        name="document_name"
                        label="Nombre del Documento de Referencia"
                        variant="outlined"
                        color={nameError ? 'error' : 'primary'}

                        value={docData.document_name}
                        onChange={handleInputChange}
                    />
                </FormControl>
                <FormControl>
                    <TextField
                        fullWidth
                        id="description"
                        name="description"
                        label="Descripción del Documento de Referencia"
                        variant="outlined"
                        multiline
                        rows={4}

                        value={docData.description}
                        onChange={handleInputChange}
                    />
                </FormControl>
                <FormControl>
                    <Autocomplete
                        options={users || []}
                        getOptionLabel={(option) => option.username || 'Vacio'}     // modificar el option.username por el .process?name correspondiente
                        renderInput={(params) => <TextField
                            error={userError}
                            helperText={userErrorMessage}
                            required
                            {...params}
                            id="user"
                            name="user"
                            label="Responsable de actualización"
                            color={userError ? 'error' : 'primary'} />}
                        fullWidth

                        value={docData.user}
                        onChange={handleResponsibleChange}
                    />
                </FormControl>
                <FormControl>
                    {errorMessage && <Typography color="error">{errorMessage}</Typography>}
                </FormControl>
                <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={!enableT || !enableC || !enableN || !enableU} // Botón deshabilitado si los campos requeridos no son válidos
                >
                    Añadir documento de referencia
                </Button>
            </Box>
        </Grid>
    );
}

export default AddDoc;