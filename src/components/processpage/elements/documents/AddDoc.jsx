// src/components/processpage/elements/documents/AddDoc.jsx
import * as React from 'react';
import { useState, useEffect } from 'react';
import UnitService from '../../../service/UnitService';
import AttributeService from '../../../service/AttributeService';

// imports for styled components
import { TextField, Autocomplete, Box, Typography, Button, FormControl } from '@mui/material';
import Grid from '@mui/material/Grid2';

// imports for checkboxe components
import { FormGroup, FormControlLabel, Checkbox, FormLabel } from '@mui/material';


const initialData = {
    type: '',
    coding: '',
    attributes: '',
    document_name: '',
    description: '',
    unit: null,
    attributeList: []
}

function AddDoc({ processName, processCoding, processResponsible, handleCloseModal, addDocumentToProcess, documents }) {
    const typeOptions = ['Documento', 'Enlace web'];
    const [docData, setDocData] = useState(initialData);

    const [executionCount, setExecutionCount] = useState(0); // Inicializamos el contador

    const [units, setUnits] = useState([]);

    const [codingAuxN, setCodingAuxN] = useState('');
    const [codingAuxL, setCodingAuxL] = useState('');

    const [attributes, setAttributes] = useState([]);

    const [fieldUpdated, setFieldUpdated] = useState({
        type: false,
        codingN: false,
        codingL: false,
        document_name: false,
        description: false,
    });

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        if (value !== docData[id]) {
            setFieldUpdated((prevState) => ({ ...prevState, [id]: true, }));
            setDocData((prevDocData) => ({ ...prevDocData, [id]: value }));
        }
    };
    const handleCodingNChange = (e) => {
        const value = e.target.value.replace(/[^0-9]/g, '');
        if (value !== codingAuxN) {
            setFieldUpdated((prevState) => ({ ...prevState, codingN: true, }));
            setCodingAuxN(value)
        }
    };
    const handleCodingLChange = (e) => {
        const value = e.target.value.replace(/[^a-z]/g, '');
        if (value !== codingAuxL) {
            setFieldUpdated((prevState) => ({ ...prevState, codingL: true, }));
            setCodingAuxL(value)
        }
    };
    const handleTypeChange = (_event, newValue) => {
        if (newValue !== docData.type) {
            setFieldUpdated((prevState) => ({ ...prevState, type: true, }));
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
                setEnableC(codingAuxN);
            }
        }
    };
    const handleCheckAttributesChange = (event) => {
        const AttribName = event.target.name;
        const isChecked = event.target.checked;

        setDocData((prevDocData) => {
            const attribute = attributes.find(attr => attr.coding === AttribName); // Encontrar el objeto completo del atributo

            const updatedAttribList = isChecked
                ? [...prevDocData.attributeList, attribute] // Agregar objeto completo si está seleccionado
                : prevDocData.attributeList.filter((attr) => attr !== attribute); // Eliminar por nombre si se deselecciona
            return {
                ...prevDocData,
                attributeList: updatedAttribList,
            };
        });
    };

    const fetchAttrib = async () => {
        try {
            const token = localStorage.getItem('token');
            const databaseName = localStorage.getItem('databaseName');
            const response = await AttributeService.getAllAttributes(databaseName, token);
            if (response.attributeList) setAttributes(response.attributeList);
        } catch (error) {
            console.error('Error fetching attributes:', error);
        }
    };
    const fetchUnits = async () => {
        try {
            const token = localStorage.getItem('token');
            const databaseName = localStorage.getItem('databaseName');
            const response = await UnitService.getAllUnits(databaseName, token);
            setUnits(response.unitList);
            setDocData((prevDocData) => ({
                ...prevDocData,
                unit: processResponsible
            }));
        } catch (error) {
            console.error('Error fetching units:', error);
        }
    };
    useEffect(() => {
        fetchAttrib();
        fetchUnits();
    }, []);

    useEffect(() => {
        if (fieldUpdated.type)
            validateFormType();
    }, [docData.type, fieldUpdated.type]);
    useEffect(() => {
        if (fieldUpdated.codingN)
            validateNumCoding();
    }, [codingAuxN, fieldUpdated.codingN]);
    useEffect(() => {
        if (fieldUpdated.codingL)
            validateCoding();
    }, [codingAuxL, fieldUpdated.codingL]);
    useEffect(() => {
        validateFormAttrib();
    }, [docData.attributeList]);
    useEffect(() => {
        if (fieldUpdated.document_name)
            validateFormName();
    }, [docData.document_name, fieldUpdated.document_name]);



    const validateFormType = () => {
        let errorText = '';
        if (!docData.type.trim()) {
            errorText += 'Es obligatorio seleccionar un tipo de proceso.';
        }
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
            if (docData.attributeList.length === 0) {
                setDocData((prevDocData) => ({ ...prevDocData, coding: ("REF_" + processCoding + "(" + codingAuxN.padStart(2, '0') + codingAuxL + ")") }));
            } else {
                setDocData((prevDocData) => ({ ...prevDocData, coding: ("REF_" + processCoding + "(" + codingAuxN.padStart(2, '0') + codingAuxL + ")[" + getSelectedAttributes() + "]") }));
            };
        }
        setCodingErrorMessage(errorText)
        setEnableC(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateNumCoding = () => {
        let errorText = '';
        if (!codingAuxN.trim()) {
            errorText += 'Es obligatorio indicar un Codigo.';
            setCodingError(true)
        } else {
            setCodingError(false)
            validateCoding();
        }
        setCodingErrorMessage(errorText)
        setEnableC(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateCoding = () => {
        if (docData.attributeList.length === 0) {
            setDocData((prevDocData) => ({ ...prevDocData, coding: ("REF_" + processCoding + "(" + codingAuxN.padStart(2, '0') + codingAuxL + ")") }));
        } else {
            setDocData((prevDocData) => ({ ...prevDocData, coding: ("REF_" + processCoding + "(" + codingAuxN.padStart(2, '0') + codingAuxL + ")[" + getSelectedAttributes() + "]") }));
        };
    };
    const validateFormAttrib = () => {
        if (docData.attributeList.length === 0) {
            setDocData((prevDocData) => ({ ...prevDocData, coding: ("REF_" + processCoding + "(" + codingAuxN.padStart(2, '0') + codingAuxL + ")") }));
        } else {
            setDocData((prevDocData) => ({ ...prevDocData, coding: ("REF_" + processCoding + "(" + codingAuxN.padStart(2, '0') + codingAuxL + ")[" + getSelectedAttributes() + "]") }));
        };
        setDocData((prevDocData) => ({ ...prevDocData, attributes: (getSelectedAttributes()) }));
    };
    const validateFormName = () => {
        let errorText = '';
        if (!docData.document_name.trim()) {
            errorText += 'Es obligatorio indicar un nombre.';
        }
        setNameErrorMessage(errorText)
        setEnableN(!errorText); // Habilita el botón si no hay mensajes de error
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (docData.type !== 'Enlace web' && documents.find(document => document.coding === docData.coding)) {
            setErrorMessage('Ya existe un documento con ese código.');
        } else if (docData.type === 'Enlace web' && documents.find(document => document.document_name === docData.document_name)) {
            setErrorMessage('Ya existe un Enlace con ese nombre.');
        } else {
            addDocumentToProcess(docData);
            handleCloseModal(true);
        }
    };

    const [typeErrorMessage, setTypeErrorMessage] = React.useState('');
    const [codingError, setCodingError] = React.useState(false);
    const [codingErrorMessage, setCodingErrorMessage] = React.useState('');
    const [nameErrorMessage, setNameErrorMessage] = React.useState('');


    const [errorMessage, setErrorMessage] = useState('');

    const [enableT, setEnableT] = useState(false);
    const [enableC, setEnableC] = useState(false);
    const [enableN, setEnableN] = useState(false);


    const getSelectedAttributes = () => {
        return attributes.filter(attribute => docData.attributeList.some(selected => selected === attribute)) // Verifica si el atributo está en la lista seleccionada
            .map(attribute => attribute.coding)  // Extrae el coding de los seleccionados
            .join('_');                          // Une los codings con "_"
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
                            error={typeErrorMessage}
                            helperText={typeErrorMessage}
                            required
                            {...params}
                            id="type"
                            name="type"
                            label="Tipo de Documento"
                            color={typeErrorMessage ? 'error' : 'primary'} />}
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
                                    {"REF_" + processCoding}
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
                                onChange={handleCodingNChange}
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
                                onChange={handleCodingLChange}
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
                        {attributes.length === 0 && (
                            <Typography variant="body2" color="textSecondary">
                                No hay atributos
                            </Typography>
                        )}
                        <FormGroup>
                            <Box
                                sx={{
                                    display: 'flex',
                                    flexWrap: 'wrap'
                                }}
                            >
                                {attributes && attributes.map((attr) => (
                                    <FormControlLabel
                                        key={attr.coding}
                                        control={
                                            <Checkbox
                                                checked={docData.attributeList.includes(attr)}
                                                onChange={handleCheckAttributesChange}
                                                name={attr.coding}
                                            />
                                        }
                                        label={(attr.coding + ': ' + attr.description) || 'Vacio'}
                                    />
                                ))}
                            </Box>
                        </FormGroup>
                    </FormControl>
                )}
                <FormControl>
                    <TextField
                        error={nameErrorMessage}
                        helperText={nameErrorMessage}
                        required
                        fullWidth
                        id="document_name"
                        name="document_name"
                        label="Nombre del Documento de Referencia"
                        variant="outlined"
                        color={nameErrorMessage ? 'error' : 'primary'}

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
                            required
                            {...params}
                            id="unit"
                            name="unit"
                            label="Responsable de actualización" />}
                        fullWidth
                        disabled={true}
                        value={docData.unit}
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
                    disabled={!enableT || !enableC || !enableN} // Botón deshabilitado si los campos requeridos no son válidos
                >
                    Añadir documento de referencia
                </Button>
            </Box>
        </Grid>
    );
}

export default AddDoc;