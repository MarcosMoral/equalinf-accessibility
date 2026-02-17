// src/components/processpage/elements/indicators/UpdateInd.jsx
import * as React from 'react';
import { useState, useEffect } from 'react';

// imports for styled components
import { TextField, Autocomplete, Box, Typography, Button, FormControl } from '@mui/material';
import Grid from '@mui/material/Grid2';

// imports for radio components
import { Radio, RadioGroup, FormControlLabel, FormLabel } from '@mui/material';

// imports for checkboxe components
import { Checkbox } from '@mui/material';

const initialData = {
    type: '',
    coding: '',
    indicator_name: '',
    description: '',
    calc_method: '',
    period: '',
    standard: '',
    optional: false,
    id: '',
    indicatorGroup: '',
}

function UpdateInd({ indGroupName, indGroupCoding, indCoding, handleCloseModal, updateIndicator, indicators }) {
    const [indData, setIndData] = useState(initialData);

    const periodOptions = ['Semana', 'Mes', 'Trimestre', 'Semestre', 'Año'];
    const [periodOp, setPeriodOp] = useState('');
    const [numPeriod, setNumPeriod] = useState(null);

    const standOptions = ['<', '<=', '=', '>', '>=', '!='];
    const [standOp, setStandOp] = useState('');
    const [numStand, setNumStand] = useState('');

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
    const handleCheckOPtionalChange = (event) => {
        setIndData((prevIndData) => ({ ...prevIndData, optional: event.target.checked }));
    };

    const fetchIndDataByCoding = async (indCoding) => {
        try {
            const indResponse = indicators.filter(indicator => indicator.coding === indCoding);
            const { type, coding, indicator_name, description, calc_method, period, standard, optional, id, indicatorGroup } = indResponse[0];
            setIndData({ type, coding, indicator_name, description, calc_method, period, standard, optional, id, indicatorGroup });

            const [num, periodText] = period.split(' ');
            setNumPeriod(num);
            setPeriodOp(periodText);

            if (type === 'Booleano') {
                setStandOp(standard);
            } else {
                const [standRelation, standValue] = standard.split(' ');
                setStandOp(standRelation);
                setNumStand(standValue);
            }
        } catch (error) {
            console.error('Error fetching indicator data:', error);
        }
    };

    useEffect(() => {
        fetchIndDataByCoding(indCoding);
    }, []);

    useEffect(() => {
        validateFormType();
    }, [indData.type]);
    useEffect(() => {
        validateFormName();
    }, [indData.indicator_name]);
    useEffect(() => {
        validateFormCalc();
    }, [indData.calc_method]);
    useEffect(() => {
        validateFormPeriod();
    }, [numPeriod, periodOp]);
    useEffect(() => {
        validateFormStandard();
    }, [numStand, standOp]);

    const validateFormType = () => {
        if (indData.type === 'Texto plano') setEnableS(true);
        else setEnableS(false);
    };
    const validateFormName = () => {
        let errorText = '';
        if (!indData.indicator_name.trim()) {
            errorText += 'Es obligatorio indicar un nombre.';
            setNameError(true);
        } else {
            setNameError(false);
        }
        setNameErrorMessage(errorText);
        setEnableN(!errorText);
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
        updateIndicator(indGroupCoding, indData);
        handleCloseModal(true);
    };

    const [nameError, setNameError] = useState(false);
    const [nameErrorMessage, setNameErrorMessage] = useState('');
    const [calcError, setCalcError] = useState(false);
    const [calcErrorMessage, setCalcErrorMessage] = useState('');
    const [periodNumError, setPeriodNumError] = React.useState(false);
    const [periodOpError, setPeriodOpError] = React.useState(false);
    const [periodErrorMessage, setPeriodErrorMessage] = React.useState('');
    const [standOpError, setStandOpError] = React.useState(false);
    const [standNumError, setStandNumError] = React.useState(false);
    const [standErrorMessage, setStandErrorMessage] = React.useState('');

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
                Actualizar Indicador del Grupo de Indicadores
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
                    <TextField
                        required
                        id="coding"
                        name="coding"
                        label="Codificación"
                        type="text"
                        helperText={'Una vez creado el indicador no se modifica su codificación, deberá borrar y crear de nuevo si desea que cambie.'}
                        value={indCoding}
                        disabled
                    />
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
                        <FormControlLabel value="Texto plano" control={<Radio />} label="Texto plano (sin formato)" />
                    </RadioGroup>
                </FormControl>
                {(indData.type !== '' && indData.type !== 'Texto plano') && (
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
                    <FormLabel id="opcional">Opcionalidad</FormLabel>
                    <Typography
                        id="opcional"
                        variant="body2"
                        color="warning"
                        sx={{ marginLeft: '8px' }}
                    >
                        Si un indicador es opcional, no es necesario que se rellene para que sea considerado completado. <br /> En caso contrario, el indicador es obligatorio y por tanto será necesario rellenarlo.
                    </Typography>
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={indData.optional}
                                onChange={handleCheckOPtionalChange}
                            />
                        }
                        label={"El indicador es opcional"}
                    />
                </FormControl>
                <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={!enableN || !enableCa || !enableP || !enableS}
                >
                    Actualizar Indicador
                </Button>
            </Box>
        </Grid>
    );
}

export default UpdateInd;
