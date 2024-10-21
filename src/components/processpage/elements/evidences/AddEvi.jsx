import { useState, useEffect } from 'react';

import TextField from '@mui/material/TextField';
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
    coding: '',
    attributes: '',
    evidence_name: '',
    description: '',
}

function AddEvi({ processName, processCoding, handleCloseModal, addEvidenceToProcess, evidences }) {

    const [eviData, setEviData] = useState(initialData);

    const [executionCount, setExecutionCount] = useState(0); // Inicializamos el contador

    const [codingAuxN, setCodingAuxN] = useState('');
    const [codingAuxL, setCodingAuxL] = useState('');

    const [errorMessage, setErrorMessage] = useState('');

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
        setEviData((prevEviData) => ({ ...prevEviData, [id]: value }));
    };

    const handleAttributesAuxChange = (e) => {
        setAttributesAux((prevAttributesAux) => ({
            ...prevAttributesAux,
            [e.target.name]: e.target.checked
        }));
    }

    useEffect(() => {
        if (executionCount < 4) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormCoding();
    }, [codingAuxN, codingAuxL]);
    useEffect(() => {
        validateFormAttrib();
    }, [attributesAux]);
    useEffect(() => {
        if (executionCount < 4) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormName();
    }, [eviData.evidence_name]);

    const validateFormCoding = () => {
        let errorText = '';
        if (!codingAuxN.trim()) {
            errorText += 'Es obligatorio indicar un Codigo.';
            setCodingError(true)
        } else {
            setCodingError(false)
            if (Object.keys(attributesAux).filter(key => attributesAux[key]).length === 0) {
                setEviData((prevEviData) => ({ ...prevEviData, coding: (processCoding + "(" + codingAuxN.padStart(2, '0') + codingAuxL + ")") }));
            } else {
                setEviData((prevEviData) => ({ ...prevEviData, coding: (processCoding + "(" + codingAuxN.padStart(2, '0') + codingAuxL + ")[" + getSelectedAttributes() + "]") }));
            };
            //setEviData((prevEviData) => ({ ...prevEviData, coding: (processCoding + "(" + codingAuxN.padStart(2, '0') + codingAuxL + ")") }));
        }
        setCodingErrorMessage(errorText)
        setEnableC(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormAttrib = () => {
        if (Object.keys(attributesAux).filter(key => attributesAux[key]).length === 0) {
            setEviData((prevEviData) => ({ ...prevEviData, coding: (processCoding + "(" + codingAuxN.padStart(2, '0') + codingAuxL + ")") }));
        } else {
            setEviData((prevEviData) => ({ ...prevEviData, coding: (processCoding + "(" + codingAuxN.padStart(2, '0') + codingAuxL + ")[" + getSelectedAttributes() + "]") }));
        };
        setEviData((prevEviData) => ({ ...prevEviData, attributes: (getSelectedAttributes()) }));
    };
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
        if (evidences.find(evidence => evidence.coding === eviData.coding)) {
            setErrorMessage('Ya existe una evidencia con ese código.');
        }
        else {
            addEvidenceToProcess(eviData);
            handleCloseModal(true);
        }
    };

    const [codingError, setCodingError] = React.useState(false);
    const [codingErrorMessage, setCodingErrorMessage] = React.useState('');
    const [nameError, setNameError] = React.useState(false);
    const [nameErrorMessage, setNameErrorMessage] = React.useState('');

    const [enableC, setEnableC] = useState(false);
    const [enableN, setEnableN] = useState(false);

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
                Añadir Evidencia al Proceso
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
                    <Box display="flex" alignItems="center">

                        <Typography
                            style={{ marginRight: '8px' }} // Espacio entre Typography y TextField
                        >
                            {processCoding}
                        </Typography>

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
                <FormControl>
                    {errorMessage && <Typography color="error">{errorMessage}</Typography>}
                </FormControl>
                <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={!enableC || !enableN} // Botón deshabilitado si los campos requeridos no son válidos
                >
                    Añadir Evidencia
                </Button>
            </Box>
        </Grid>
    );
}

export default AddEvi;