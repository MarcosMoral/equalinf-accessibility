// src/components/processpage/elements/documents/UpdateDoc.jsx
import * as React from 'react';
import { useState, useEffect } from 'react';
import UnitService from '../../../service/UnitService';

// imports for styled components
import { TextField, Autocomplete, Box, Typography, Button, FormControl } from '@mui/material';
import Grid from '@mui/material/Grid2';

import { useDatabase } from '../../../../context/DatabaseContext';

const initialData = {
    type: '',
    coding: '',
    attributes: '',
    document_name: '',
    description: '',
    unit: null,
    responsible_update: null,
    id: '',
}

function UpdateDoc({ processName, processCoding, docCoding, handleCloseModal, updateDocumentToProcess, documents }) {
    const { databaseName } = useDatabase();
    const typeOptions = ['Documento', 'Enlace web'];
    const [docData, setDocData] = useState(initialData);

    const [units, setUnits] = useState([]);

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
            setDocData((prevDocData) => ({
                ...prevDocData,
                coding: ''
            }));
        }
        else {
            setDocData((prevDocData) => ({
                ...prevDocData,
                coding: docCoding
            }));
        }

    };
    const handleResponsibleChange = (_event, newValue) => {
        setDocData((prevDocData) => ({
            ...prevDocData,
            unit: newValue
        }));
    };

    const fetchDocDataByCoding = async (docCoding) => {
        try {
            const docResponse = documents.filter(document => document.coding === docCoding);
            const { type, coding, attributes, document_name, description, unit, responsible_update, id } = docResponse[0];
            setDocData({ type, coding, attributes, document_name, description, unit, responsible_update, id });
        } catch (error) {
            console.error('Error fetching document data:', error);
        }
    };
    const fetchUnits = async () => {
        try {
            const token = localStorage.getItem('token'); // Retrieve the token from localStorage
            
            const response = await UnitService.getAllUnits(databaseName, token);
            setUnits(response.unitList); // Assuming the list of users is under the key 'userList'
        } catch (error) {
            console.error('Error fetching units:', error);
        }
    };
    useEffect(() => {
        fetchDocDataByCoding(docCoding);
        fetchUnits();
    }, []);

    useEffect(() => {
        validateFormName();
    }, [docData.document_name]);
    useEffect(() => {
        validateFormUnit();
    }, [docData.unit]);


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
        if (!docData.unit && !docData.responsible_update) {
            errorText += 'Es obligatorio indicar un Responsable.';
            setUnitError(true)
        } else { setUnitError(false) }
        setUnitErrorMessage(errorText)
        setEnableU(!errorText); // Habilita el botón si no hay mensajes de error
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        updateDocumentToProcess(docData);
        handleCloseModal(true);
    };

    const [nameError, setNameError] = React.useState(false);
    const [nameErrorMessage, setNameErrorMessage] = React.useState('');
    const [unitError, setUnitError] = React.useState(false);
    const [unitErrorMessage, setUnitErrorMessage] = React.useState('');

    const [enableN, setEnableN] = useState(false);
    const [enableU, setEnableU] = useState(false);


    return (
        <Grid container spacing={2}>
            <Typography
                component="h1"
                variant="h4"
                textAlign="center"
                sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}

            >
                Actualizar Documento de Referencia del Proceso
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
                            required
                            {...params}
                            id="type"
                            name="type"
                            label="Tipo de Documento" />}
                        fullWidth

                        disabled
                        value={docData.type}
                        onChange={handleTypeChange}
                    />
                </FormControl>
                {docData.type === 'Documento' && (
                    <FormControl>
                        <TextField
                            required
                            id="coding"
                            name="coding"
                            label="Codificación"
                            type="text"
                            helperText={'Una vez creado el documento no se modifica su codificación, deberá borrar y crear de nuevo si desea que cambie.'}
                            value={docCoding}
                            disabled
                        />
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
                        disabled
                        value={docData.unit || docData.responsible_update}
                        onChange={handleResponsibleChange}
                    />
                </FormControl>
                <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={!enableN || !enableU} // Botón deshabilitado si los campos requeridos no son válidos
                >
                    Actualizar documento de referencia
                </Button>
            </Box>
        </Grid>
    );
}

export default UpdateDoc;