import { useState, useEffect } from 'react';
import AttributeService from '../../../service/AttributeService';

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
    calc_method: '',
    period: '',
    standard: ''
}

function AddInd({ indGroupName, indGroupCoding, handleCloseModal, addIndicatorToProcess, indicators }) {
    const [indData, setIndData] = useState(initialData);

    const [executionCount, setExecutionCount] = useState(0); // Inicializamos el contador

    const [codingAuxL, setCodingAuxL] = useState('');

    const periodOptions = ['Semana', 'Mes', 'Trimestre', 'Semestre', 'Año'];
    const [periodOp, setPeriodOp] = useState('');
    const [numPeriod, setNumPeriod] = useState('');

    const standOptions = ['<', '<=', '=', '>', '>=', '!='];
    const [standOp, setStandOp] = useState('');
    const [numStand, setNumStand] = useState('');

    // Manejar cambios en los campos del formulario
    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setIndData((prevIndData) => ({ ...prevIndData, [id]: value }));
    };
    const handleTypeChange = (e) => {
        setIndData((prevIndData) => ({ ...prevIndData, type: e.target.value }));
        setStandOp('');
        setNumStand('');
    };
    const handlePeriodChange = (_event, newValue) => {
        setPeriodOp(newValue || '');
    };
    const handlStandChange = (_event, newValue) => {
        setStandOp(newValue || '');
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
    }, [indData.calc_method]);
    useEffect(() => {
        if (executionCount < 12) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormPeriod();
    }, [numPeriod, periodOp]);
    useEffect(() => {
        if (executionCount < 12) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormStandard();
    }, [numStand, standOp]);

    const validateFormType = () => {
        if (indData.type === 'Texto Plano') setEnableS(true);
        else setEnableS(false);
        setEnableT(indData.type.trim());
    };
    const validateFormCoding = () => {
        let errorText = '';
        if (!codingAuxL.trim()) {
            errorText += 'Es obligatorio indicar un Codigo.';
            setCodingError(true)
        } else {
            setCodingError(false)
            setIndData((prevIndData) => ({ ...prevIndData, coding: (indGroupCoding.replace(/\((\d+)\)/, `($1${codingAuxL})`)) }));
            console.log('coding',indGroupCoding.replace(/\((\d+)\)/, `($1${codingAuxL})`));
            //setIndData((prevIndData) => ({ ...prevIndData, coding: (indGroupCoding + codingAuxL) }));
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
        if (!indData.calc_method.trim()) {
            errorText += 'Es obligatorio indicar una forma de cálculo.';
            setCalcError(true)
        } else { setCalcError(false) }
        setCalcErrorMessage(errorText)
        setEnableCa(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormPeriod = () => {
        let errorText = '';
        if (numPeriod <= 0 || !periodOp.trim()) {
            errorText += 'Es obligatorio indicar una periodicidad.';
        } else {
            setIndData((prevIndData) => ({ ...prevIndData, period: (numPeriod + " " + periodOp) }));
        }
        setPeriodNumError(numPeriod <= 0);
        setPeriodOpError(!periodOp.trim());
        setPeriodErrorMessage(errorText)
        setEnableP(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormStandard = () => {
        let errorText = '';
        if (indData.type === 'Booleano') {
            if (!standOp.trim()) {
                errorText += 'Es obligatorio indicar un estándar.';
                setStandOpError(true)
            } else {
                setIndData((prevIndData) => ({ ...prevIndData, standard: (standOp) }));
                setStandOpError(false)
            }
            setStandNumError(false);
        } else if (indData.type === 'Numérico' || indData.type === 'Porcentaje') {
            if (!numStand.trim() || !standOp.trim()) {
                errorText += 'Es obligatorio indicar un estándar.';
            } else {
                setIndData((prevIndData) => ({ ...prevIndData, standard: (standOp + " " + numStand) }));
            }
            setStandOpError(!standOp.trim());
            setStandNumError(!numStand.trim());
        } else {
            setStandOpError(false);
            setStandNumError(false);
        }
        setStandErrorMessage(errorText);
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
    const [periodNumError, setPeriodNumError] = React.useState(false);
    const [periodOpError, setPeriodOpError] = React.useState(false);
    const [periodErrorMessage, setPeriodErrorMessage] = React.useState('');
    const [standOpError, setStandOpError] = React.useState(false);
    const [standNumError, setStandNumError] = React.useState(false);
    const [standErrorMessage, setStandErrorMessage] = React.useState('');

    const [errorMessage, setErrorMessage] = useState('');

    const [enableT, setEnableT] = useState(false);
    const [enableC, setEnableC] = useState(false);
    const [enableN, setEnableN] = useState(false);
    const [enableCa, setEnableCa] = useState(false);
    const [enableP, setEnableP] = useState(false);
    const [enableS, setEnableS] = useState(true);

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
                {`(${indGroupCoding}) ${indGroupName}`}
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
                            {indGroupCoding.slice(0, indGroupCoding.indexOf(")", indGroupCoding.indexOf("(")))}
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
                            {indGroupCoding.slice(indGroupCoding.indexOf(")", indGroupCoding.indexOf("(")))}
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
                        id="calc_method"
                        name="calc_method"
                        label="Forma de cálculo"
                        variant="outlined"
                        color={calcError ? 'error' : 'primary'}

                        value={indData.calc_method}
                        onChange={handleInputChange}
                    />
                </FormControl>
                <FormControl>
                    <Box display="flex" alignItems="center">
                        <Typography
                            sx={{ whiteSpace: 'nowrap' }}
                        >
                            Periodicidad: Cada
                        </Typography>
                        <TextField style={{ marginLeft: '8px' }}
                            error={periodNumError}
                            required
                            id="numPeriod"
                            name="numPeriod"
                            label="Número de veces"
                            type="number"
                            color={periodNumError ? 'error' : 'primary'}
                            value={numPeriod}
                            onChange={(e) => { setNumPeriod(e.target.value.replace(/[^0-9]/g, '')) }}
                            slotProps={{
                                htmlInput: {
                                    pattern: '[0-9]*',     // Solo permite números
                                }
                            }}
                            sx={{ width: '28%' }}
                        />
                        <Autocomplete
                            options={periodOptions}
                            renderInput={(params) => <TextField
                                style={{ marginLeft: '8px' }}
                                error={periodOpError}
                                required
                                {...params}
                                id="periodOp"
                                name="periodOp"
                                label="Frecuencia"
                                color={periodOpError ? 'error' : 'primary'}
                                sx={{ width: '28%' }} />}
                            fullWidth
                            value={periodOp}
                            onChange={handlePeriodChange}

                        />
                    </Box>
                    {periodErrorMessage && (
                        <Typography
                            style={{ marginTop: '8px', marginLeft: '14px' }} // Espacio entre Typography y TextField
                            variant='caption'
                            color='error'
                        >
                            {periodErrorMessage}
                        </Typography>
                    )}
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
                {(indData.type !== '' && indData.type !== 'Texto Plano') && (
                    <FormControl>
                        <Box display="flex" alignItems="center">
                            <Typography
                                sx={{ whiteSpace: 'nowrap' }}
                            >
                                Estándar:
                            </Typography>
                            {(indData.type === 'Numérico' || indData.type === 'Porcentaje') && (
                                <Autocomplete
                                options={standOptions}
                                renderInput={(params) => <TextField
                                    style={{ marginLeft: '8px' }}
                                    error={standOpError}
                                    required
                                    {...params}
                                    id="standOp"
                                    name="standOp"
                                    label="Relación"
                                    color={standOpError ? 'error' : 'primary'}
                                    sx={{ width: '164px' }} />}
                                value={standOp}
                                onChange={handlStandChange}
                            />
                            )}
                            {(indData.type === 'Booleano') && (
                                <Autocomplete
                                options={['Sí / Verdad', 'No / Falso']}
                                renderInput={(params) => <TextField
                                    style={{ marginLeft: '8px' }}
                                    error={standOpError}
                                    required
                                    {...params}
                                    id="standOp"
                                    name="standOp"
                                    label="Relación"
                                    color={standOpError ? 'error' : 'primary'}
                                    sx={{ width: '164px' }} />}
                                value={standOp}
                                onChange={handlStandChange}
                            />
                            )}
                            {(indData.type === 'Numérico' || indData.type === 'Porcentaje') && (
                                <TextField style={{ marginLeft: '8px' }}
                                    error={standNumError}
                                    required
                                    id="numStand"
                                    name="numStand"
                                    label="Valor"
                                    type="number"
                                    color={standNumError ? 'error' : 'primary'}
                                    value={numStand}
                                    onChange={(e) => { setNumStand(e.target.value.replace(/[^0-9]/g, '')) }}
                                    slotProps={{
                                        htmlInput: {
                                            pattern: '[0-9]*',     // Solo permite números
                                        }
                                    }}
                                    sx={{ width: '128px' }}
                                />
                            )}
                        </Box>
                        {standErrorMessage && (
                            <Typography
                                style={{ marginTop: '8px', marginLeft: '14px' }} // Espacio entre Typography y TextField
                                variant='caption'
                                color='error'
                            >
                                {standErrorMessage}
                            </Typography>
                        )}
                    </FormControl>
                )}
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