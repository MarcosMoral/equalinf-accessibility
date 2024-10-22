import { useState, useEffect } from 'react';
import UnitService from '../../../service/UnitService';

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
    unit: null,
}

function AddDoc({ processName, processCoding, handleCloseModal, addDocumentToProcess, documents }) {
    const typeOptions = ['Documento', 'Enlace web'];
    const [docData, setDocData] = useState(initialData);

    const [executionCount, setExecutionCount] = useState(0); // Inicializamos el contador

    const [units, setUnits] = useState([]);

    const [codingAuxN, setCodingAuxN] = useState('');
    const [codingAuxL, setCodingAuxL] = useState('');

    const [attributesAux, setAttributesAux] = useState({
        UU: false,
        YY_ZZ: false,
        TT: false,
        SS: false,
        AA: false,
        XX: false,
        EE: false,
        MM: false,
        YY: false,
        II: false,
        PP: false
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
            unit: newValue
        }));
    };
    const handleAttributesAuxChange = (e) => {
        setAttributesAux((prevAttributesAux) => ({
            ...prevAttributesAux,
            [e.target.name]: e.target.checked
        }));
    }

    const fetchUnits = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await UnitService.getAllUnits(token);
            setUnits(response.unitList);
        } catch (error) {
            console.error('Error fetching units:', error);
        }
    };
    useEffect(() => {
        fetchUnits();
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
        validateFormUnit();
    }, [docData.unit]);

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
    const validateFormUnit = () => {
        let errorText = '';
        if (!docData.unit) {
            errorText += 'Es obligatorio indicar un Responsable.';
            setUnitError(true)
        } else { setUnitError(false) }
        setUnitErrorMessage(errorText)
        setEnableU(!errorText); // Habilita el botón si no hay mensajes de error
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (docData.type != 'Enlace web' && documents.find(document => document.coding === docData.coding)) {
            setErrorMessage('Ya existe un documento con ese código.');
        }
        else {
            addDocumentToProcess(docData);
            handleCloseModal(true);
        }
    };

    const [typeError, setTypeError] = React.useState(false);
    const [typeErrorMessage, setTypeErrorMessage] = React.useState('');
    const [codingError, setCodingError] = React.useState(false);
    const [codingErrorMessage, setCodingErrorMessage] = React.useState('');
    const [nameError, setNameError] = React.useState(false);
    const [nameErrorMessage, setNameErrorMessage] = React.useState('');
    const [unitError, setUnitError] = React.useState(false);
    const [unitErrorMessage, setUnitErrorMessage] = React.useState('');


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
                Añadir Documento de Referencia al Proceso
            </Typography>
            <Typography
                component="h1"
                variant="h4"
                textAlign="center"
                sx={{
                    width: '100%',
                    fontSize: 'clamp(2rem, 10vw, 2.15rem)',
                    whiteSpace: 'nowrap',        // Evita que el texto se divida en varias líneas
                    overflow: 'hidden',          // Oculta el texto que se desborda
                    textOverflow: 'ellipsis'     // Aplica el efecto de elipsis ("...")
                }}
            >
                {`(${processCoding}) ${processName}`}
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
                                        maxLength: 2,           // Limita a 2 caracteres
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
                                    setCodingAuxL(e.target.value.replace(/[^a-z]/g, ''))
                                }}
                                slotProps={{
                                    htmlInput: {
                                        maxLength: 1,           // Limita a 3 caracteres
                                        pattern: '[a-z]?',     // Solo permite números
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
                                    control={<Checkbox checked={attributesAux.curso_académico} onChange={handleAttributesAuxChange} name="YY_ZZ" />}
                                    label="YY_ZZ: curso académico"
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
                        options={units || []}
                        getOptionLabel={(option) => option.unit_name || 'Vacio'} 
                        renderInput={(params) => <TextField
                            error={unitError}
                            helperText={unitErrorMessage}
                            required
                            {...params}
                            id="unit"
                            name="unit"
                            label="Responsable de actualización"
                            color={unitError ? 'error' : 'primary'} />}
                        fullWidth

                        value={docData.unit}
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