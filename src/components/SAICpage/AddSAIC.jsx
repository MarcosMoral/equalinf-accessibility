import { useState, useEffect } from 'react';
import SAICService from '../service/SAICService';

import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import { Typography } from "@mui/material";
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl'

//
import * as React from 'react';
//

import Grid from '@mui/material/Grid2';

const initialData = {
    saic_name: '',
    copy: null,
}

function AddSAIC({ handleCloseModal, addSAIC }) {
    const [SAICData, setSAICData] = useState(initialData);

    const [executionCount, setExecutionCount] = useState(0); // Inicializamos el contador

    const [SAICs, setSAICs] = useState([]);

    const [anio1, setAnio1] = useState('');
    const [anio2, setAnio2] = useState('');

    // Manejar cambios en los campos del formulario
    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setSAICData((prevSaicData) => ({ ...prevSaicData, [id]: value }));
    };
    const handleResponsibleChange = (_event, newValue) => {
        setSAICData((prevSaicData) => ({
            ...prevSaicData,
            copy: newValue
        }));
    };

    const fetchSAICs = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await SAICService.getAllDatabases(token);
            const filteredDatabases = response.databaseName.filter((name) =>
                name.startsWith("pac_db_")
                //name.startsWith("pac_db")
            );
            setSAICs(filteredDatabases);
        } catch (error) {
            console.error('Error fetching SAICs:', error);
        }
    };
    useEffect(() => {
        fetchSAICs();
    }, []);

    useEffect(() => {
        if (executionCount < 8) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormName();
    }, [anio1, anio2]);
    useEffect(() => {
        if (executionCount < 4) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormCopy();
    }, [SAICData.copy]);

    const validateFormName = () => {
        let errorText = '';
        if (!anio1.trim() || !anio2.trim()) {
            errorText += 'Es obligatorio indicar una curso académico.';
        } else {
            setSAICData((prevSaicData) => ({ ...prevSaicData, saic_name: ('20' + anio1 + '-' + anio2) }));
        }
        setA1ErrorMessage(!anio1.trim());
        setA2ErrorMessage(!anio2.trim());
        setNameErrorMessage(errorText)
        setEnableN(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormCopy = () => {
        let errorText = '';
        if (!SAICData.copy) {
            errorText += 'Es obligatorio indicar.';
        }
        setCopyErrorMessage(errorText)
        setEnableU(!errorText); // Habilita el botón si no hay mensajes de error
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (SAICData.type != 'Enlace web' && SAICs.find(saic => saic.coding === SAICData.coding)) {
            setErrorMessage('Ya existe un SAIC con ese código.');
        }
        else {
            addSAIC(SAICData);
            handleCloseModal(true);
        }
    };
    const [nameErrorMessage, setNameErrorMessage] = React.useState('');
    const [A1ErrorMessage, setA1ErrorMessage] = React.useState('');
    const [A2ErrorMessage, setA2ErrorMessage] = React.useState('');
    const [copyErrorMessage, setCopyErrorMessage] = React.useState('');


    const [errorMessage, setErrorMessage] = useState('');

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
                Añadir SAIC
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
                        fullWidth
                        id="saic_name"
                        name="saic_name"
                        label="Nombre del nuevo SAIC"
                        variant="outlined"

                        value={SAICData.saic_name}
                        disabled
                    />
                </FormControl>
                <FormControl>
                    <TextField
                        fullWidth
                        id="saic_name"
                        name="saic_name"
                        label="Nombre del SAIC"
                        variant="outlined"

                        value={SAICData.saic_name}
                        disabled
                    />
                </FormControl>
                <Typography
                    style={{ marginTop: '8px', marginLeft: '14px' }} // Espacio entre Typography y TextField
                    variant='caption'
                >
                    Se copiarán tanto el esquema completo del SAIC como los documentos de referencia que 
                    no estén relacionados con un año concreto del año {SAICData.saic_name}.
                </Typography>
                <FormControl>
                    {errorMessage && <Typography color="error">{errorMessage}</Typography>}
                </FormControl>
                <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={!enableN || !enableU} // Botón deshabilitado si los campos requeridos no son válidos
                >
                    Añadir SAIC
                </Button>
            </Box>
        </Grid>
    );
}

export default AddSAIC;