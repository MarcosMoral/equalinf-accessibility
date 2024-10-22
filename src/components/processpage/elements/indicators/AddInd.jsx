import { useState, useEffect } from 'react';
import OriginService from '../../../service/OriginService';

import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import { Typography } from "@mui/material";
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl'

//
import * as React from 'react';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
//

import Grid from '@mui/material/Grid2';

const initialData = {
    type: '',
    coding: '',
    indicator_name: '',
    description: '',
    calcMethod: '',
    period: '',
    standard: ''
}

function AddInd({ indGroupName, indGroupCoding, handleCloseModal, addIndicatorToProcess, indicators }) {
    const [indData, setIndData] = useState(initialData);

    const [executionCount, setExecutionCount] = useState(0); // Inicializamos el contador

    const [codingAuxL, setCodingAuxL] = useState('');

    // Manejar cambios en los campos del formulario
    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setIndData((prevIndData) => ({ ...prevIndData, [id]: value }));
    };
    const handleTypeChange = (e) => {
        setIndData((prevIndData) => ({ ...prevIndData, type: e.target.value }));
    };

    useEffect(() => {
        if (executionCount < 12) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormType();
    }, [indData.type]);
    useEffect(() => {
        if (executionCount < 12) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormCoding();
    }, [codingAuxL]);
    useEffect(() => {
        if (executionCount < 12) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormName();
    }, [indData.indicator_name]);
    useEffect(() => {
        if (executionCount < 12) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormCalc();
    }, [indData.calcMethod]);
    useEffect(() => {
        if (executionCount < 12) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormPeriod();
    }, [indData.period]);
    useEffect(() => {
        if (executionCount < 12) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormStandard();
    }, [indData.standard]);

    const validateFormType = () => {
        setEnableT(indData.type.trim());
    };
    const validateFormCoding = () => {
        let errorText = '';
        if (!codingAuxL.trim()) {
            errorText += 'Es obligatorio indicar un Codigo.';
            setCodingError(true)
        } else {
            setCodingError(false)
            setIndData((prevIndData) => ({ ...prevIndData, coding: (indGroupCoding + codingAuxL + ")") }));
        }
        setCodingErrorMessage(errorText)
        setEnableC(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormName = () => {
        let errorText = '';
        if (!indData.indicator_name.trim()) {
            errorText += 'Es obligatorio indicar un nombre.';
            setNameError(true)
        } else { setNameError(false) }
        setNameErrorMessage(errorText)
        setEnableN(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormCalc = () => {
        let errorText = '';
        if (!indData.calcMethod.trim()) {
            errorText += 'Es obligatorio indicar una forma de cálculo.';
            setCalcError(true)
        } else { setCalcError(false) }
        setCalcErrorMessage(errorText)
        setEnableCa(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormPeriod = () => {
        let errorText = '';
        if (!indData.period.trim()) {
            errorText += 'Es obligatorio indicar una periodicidad.';
            setPeriodError(true)
        } else { setPeriodError(false) }
        setPeriodErrorMessage(errorText)
        setEnableP(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormStandard = () => {
        let errorText = '';
        if (!indData.standard.trim()) {
            errorText += 'Es obligatorio indicar un estándar.';
            setStandError(true)
        } else { setStandError(false) }
        setStandErrorMessage(errorText)
        setEnableS(!errorText); // Habilita el botón si no hay mensajes de error
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (indicators.find(indicator => indicator.coding === indData.coding)) {
            setErrorMessage('Ya existe un indicador con ese código.');
        }
        else {
            addIndicatorToProcess(indGroupCoding, indData);
            handleCloseModal(true);
        }
    };

    const [codingError, setCodingError] = React.useState(false);
    const [codingErrorMessage, setCodingErrorMessage] = React.useState('');
    const [nameError, setNameError] = React.useState(false);
    const [nameErrorMessage, setNameErrorMessage] = React.useState('');
    const [calcError, setCalcError] = React.useState(false);
    const [calcErrorMessage, setCalcErrorMessage] = React.useState('');
    const [periodError, setPeriodError] = React.useState(false);
    const [periodErrorMessage, setPeriodErrorMessage] = React.useState('');
    const [standError, setStandError] = React.useState(false);
    const [standErrorMessage, setStandErrorMessage] = React.useState('');

    const [errorMessage, setErrorMessage] = useState('');

    const [enableT, setEnableT] = useState(false);
    const [enableC, setEnableC] = useState(false);
    const [enableN, setEnableN] = useState(false);
    const [enableCa, setEnableCa] = useState(false);
    const [enableP, setEnableP] = useState(false);
    const [enableS, setEnableS] = useState(false);

    return (
        <Grid container spacing={2}>
            <Typography
                component="h1"
                variant="h4"
                textAlign="center"
                sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}

            >
                Añadir Indicador al grupo de Indicadores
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
                {`(${indGroupCoding})) ${indGroupName}`}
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
                            style={{ marginRight: '4px' }} // Espacio entre Typography y TextField
                        >
                            {indGroupCoding}
                        </Typography>
                        <TextField
                            error={codingError}
                            required
                            id="coding"
                            name="coding"
                            label="letra"
                            type="text"
                            color={codingError ? 'error' : 'primary'}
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
                        <Typography style={{ marginLeft: '4px' }}>
                            {")"}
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
                <FormControl>
                    <TextField
                        error={nameError}
                        helperText={nameErrorMessage}
                        required
                        fullWidth
                        id="indicator_name"
                        name="indicator_name"
                        label="Nombre del Indicador"
                        variant="outlined"
                        color={nameError ? 'error' : 'primary'}

                        value={indData.indicator_name}
                        onChange={handleInputChange}
                    />
                </FormControl>
                <FormControl>
                    <TextField
                        fullWidth
                        id="description"
                        name="description"
                        label="Descripción del Indicador"
                        variant="outlined"
                        multiline
                        rows={4}

                        value={indData.description}
                        onChange={handleInputChange}
                    />
                </FormControl>
                <FormControl>
                    <TextField
                        error={calcError}
                        helperText={calcErrorMessage}
                        required
                        fullWidth
                        id="calcMethod"
                        name="calcMethod"
                        label="Forma de cálculo"
                        variant="outlined"
                        color={calcError ? 'error' : 'primary'}

                        value={indData.calcMethod}
                        onChange={handleInputChange}
                    />
                </FormControl>
                <FormControl>
                    <TextField
                        error={periodError}
                        helperText={periodErrorMessage}
                        required
                        fullWidth
                        id="period"
                        name="period"
                        label="Periodicidad"
                        variant="outlined"
                        color={periodError ? 'error' : 'primary'}

                        value={indData.period}
                        onChange={handleInputChange}
                    />
                </FormControl>
                <FormControl>
                    <FormLabel id="type">Tipo de Indicador</FormLabel>
                    <RadioGroup
                        aria-labelledby="type"
                        name="type"
                        value={indData.type}
                        onChange={handleTypeChange}
                    >
                        <FormControlLabel value="Numérico" control={<Radio />} label="Numérico (entero o decimal)" />
                        <FormControlLabel value="Porcentaje" control={<Radio />} label="Porcentaje (entre 0% y 100%)" />
                        <FormControlLabel value="Booleano" control={<Radio />} label="Booleano (sí/no)" />
                        <FormControlLabel value="Texto Plano" control={<Radio />} label="Texto plano (sin formato)" />
                    </RadioGroup>
                </FormControl>
                <FormControl>
                    <TextField
                        error={standError}
                        helperText={standErrorMessage}
                        required
                        fullWidth
                        id="standard"
                        name="standard"
                        label="Estándar"
                        variant="outlined"
                        color={standError ? 'error' : 'primary'}

                        value={indData.standard}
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
                    disabled={!enableT || !enableC || !enableN || !enableCa || !enableP || !enableS} // Botón deshabilitado si los campos requeridos no son válidos
                >
                    Añadir Indicador
                </Button>
            </Box>
        </Grid>
    );
}

export default AddInd;