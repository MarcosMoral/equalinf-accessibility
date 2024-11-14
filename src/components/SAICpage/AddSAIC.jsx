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
    newDatabaseYear: '',
    originalDatabaseYear: '',
    version: '',
}

function AddSAIC({ handleCloseModal, databases }) {
    const [SAICData, setSAICData] = useState(initialData);

    const [executionCount, setExecutionCount] = useState(0); // Inicializamos el contador


    // Manejar cambios en los campos del formulario
    const handleInputChange = (e) => {
        let value = e.target.value.replace(/[^0-9.]/g, '');
        setSAICData((prevSaicData) => ({ ...prevSaicData, version: value }));
    };
    const fetchSAICs = async () => {
        const extractYears = (databaseName) => {
            const match = databaseName.match(/(\d{4}_\d{4})$/);
            return match ? match[0] : '';
        };
        const originalDatabaseYear = extractYears(databases[databases.length - 1].databaseName);
        setSAICData((prevSaicData) => ({
            ...prevSaicData,
            originalDatabaseYear: originalDatabaseYear,
        }));

        const incrementYear = (yearString) => {
            const years = yearString.split('_').map(Number);
            return `${years[0] + 1}_${years[1] + 1}`;
        };
        const newDatabaseYear = incrementYear(originalDatabaseYear);
        setSAICData((prevSaicData) => ({
            ...prevSaicData,
            newDatabaseYear: newDatabaseYear,
        }));
    };
    useEffect(() => {
        fetchSAICs();
    }, []);

    useEffect(() => {
        if (executionCount < 2) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormVersion();
    }, [SAICData.version]);

    const validateFormVersion = () => {
        let errorText = '';
        if (!SAICData.version.trim()) {
            errorText += 'Es obligatorio indicar una versión.';
        }
        setVersionErrorMessage(errorText)
        setEnableV(!errorText); // Habilita el botón si no hay mensajes de error
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const response = await SAICService.migrateDatabase(SAICData, token);
            if (response.error) {
                setErrorMessage(response.error);
            } else {
                setErrorMessage('');
                setSAICData(initialData);
            }
            handleCloseModal(true);
            window.location.reload();
        } catch (error) {
            setErrorMessage('Error al registrar el SAIC.');
            console.error(error);
        }
    };
    const [versionErrorMessage, setVersionErrorMessage] = React.useState('');

    const [errorMessage, setErrorMessage] = useState('');

    const [enableV, setEnableV] = useState(false);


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
                        id="newDatabaseYear"
                        name="newDatabaseYear"
                        label="Nombre del nuevo SAIC"
                        variant="outlined"

                        value={SAICData.newDatabaseYear}
                        disabled
                    />
                </FormControl>
                <FormControl>
                    <TextField
                        error={versionErrorMessage}
                        helperText={versionErrorMessage}
                        required
                        fullWidth
                        id="version"
                        name="version"
                        label="Versión del SAIC"
                        variant="outlined"
                        color={versionErrorMessage ? 'error' : 'primary'}

                        value={SAICData.version}
                        onChange={handleInputChange}
                        slotProps={{
                            htmlInput: {
                                pattern: '[a-z]?',     // Solo permite números
                            }
                        }}
                    />
                </FormControl>
                <Typography
                    style={{ marginTop: '8px', marginLeft: '14px' }} // Espacio entre Typography y TextField
                    variant='caption'
                >
                    Se copiarán tanto el esquema completo del SAIC como los documentos de referencia que
                    no estén relacionados con un año concreto del año {SAICData.originalDatabaseYear}.
                </Typography>
                <FormControl>
                    {errorMessage && <Typography color="error">{errorMessage}</Typography>}
                </FormControl>
                <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={!enableV} // Botón deshabilitado si los campos requeridos no son válidos
                >
                    Añadir SAIC
                </Button>
            </Box>
        </Grid>
    );
}

export default AddSAIC;