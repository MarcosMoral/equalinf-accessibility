import { useState, useEffect } from 'react';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import { Typography } from "@mui/material";
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import * as React from 'react';
import Grid from '@mui/material/Grid2';

const initialData = {
    coding: '',
    attributes: '',
    evidence_name: '',
    description: '',
}

function UpdateEvi({ processName, processCoding, evidCoding, handleCloseModal, updateEvidenceToProcess, evidences }) {
    const [eviData, setEviData] = useState(initialData);

    // Manejar cambios en los campos del formulario
    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setEviData((prevEviData) => ({ ...prevEviData, [id]: value }));
    };

    const fetchEviDataByCoding = async (evidCoding) => {
        try {
            const eviResponse = evidences.filter(evidence => evidence.coding === evidCoding);
            const { coding, attributes, evidence_name, description } = eviResponse[0];
            setEviData({ coding, attributes, evidence_name, description });
        } catch (error) {
            console.error('Error fetching evidence data:', error);
        }
    };
    useEffect(() => {
        fetchEviDataByCoding(evidCoding);
    }, []);

    useEffect(() => {
        validateFormName();
    }, [eviData.evidence_name]);

    const validateFormName = () => {
        let errorText = '';
        if (!eviData.evidence_name.trim()) {
            errorText += 'Es obligatorio indicar un nombre.';
            setNameError(true)
        } else { setNameError(false) }
        setNameErrorMessage(errorText)
        setEnableN(!errorText); // Habilita el botón si no hay mensajes de error
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        updateEvidenceToProcess(eviData);
        handleCloseModal(true);
    };

    const [nameError, setNameError] = React.useState(false);
    const [nameErrorMessage, setNameErrorMessage] = React.useState('');

    const [enableN, setEnableN] = useState(false);

    return (
        <Grid container spacing={2}>
            <Typography
                component="h1"
                variant="h4"
                textAlign="center"
                sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
            >
                Actualizar Evidencia del Proceso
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
                    <TextField
                        required
                        id="coding"
                        name="coding"
                        label="Codificación"
                        type="text"
                        helperText={'Una vez creada la evidencia no se modifica su codificación, deberá borrar y crear de nuevo si desea que cambie.'}
                        value={evidCoding}
                        disabled
                    />
                </FormControl>
                <FormControl>
                    <TextField
                        error={nameError}
                        helperText={nameErrorMessage}
                        required
                        fullWidth
                        id="evidence_name"
                        name="evidence_name"
                        label="Nombre de la Evidencia"
                        variant="outlined"
                        color={nameError ? 'error' : 'primary'}
                        value={eviData.evidence_name}
                        onChange={handleInputChange}
                    />
                </FormControl>
                <FormControl>
                    <TextField
                        fullWidth
                        id="description"
                        name="description"
                        label="Descripción de la Evidencia"
                        variant="outlined"
                        multiline
                        rows={4}
                        value={eviData.description}
                        onChange={handleInputChange}
                    />
                </FormControl>
                <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={!enableN} // Botón deshabilitado si los campos requeridos no son válidos
                >
                    Actualizar Evidencia
                </Button>
            </Box>
        </Grid>
    );
}

export default UpdateEvi;
