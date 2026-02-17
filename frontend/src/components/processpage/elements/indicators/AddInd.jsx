//src/components/processpage/elements/indicators/AddInd.jsx
import * as React from 'react';
import { useState, useEffect } from 'react';

// imports for form components
import { TextField, Autocomplete, Box, Typography, Button, FormControl } from '@mui/material';
import Grid from '@mui/material/Grid2';

// imports for radio selection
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
    optional: false
}

function AddInd({ indGroupName, indGroupCoding, handleCloseModal, addIndicatorToProcess, indicators }) {
    const [indData, setIndData] = useState(initialData);

    const [codingAuxL, setCodingAuxL] = useState('');

    const periodOptions = ['Semana', 'Mes', 'Trimestre', 'Semestre', 'Año'];
    const [opPeriod, setOpPeriod] = useState('');
    const [numPeriod, setNumPeriod] = useState('');

    const standOptions = ['<', '≤', '=', '>', '≥', '≠'];
    const [standOp, setStandOp] = useState('');
    const [numStand, setNumStand] = useState('');

    const [fieldUpdated, setFieldUpdated] = useState({
        codingL: false,
        indicator_name: false,
        calc_method: false,
        period: false,
        standard: false
    });

    // Manejar cambios en los campos del formulario
    const handleInputChange = (e) => {
        const { id, value } = e.target;
        if (value !== indData[id]) {
            setFieldUpdated((prevState) => ({ ...prevState, [id]: true }));
            setIndData((prevIndData) => ({ ...prevIndData, [id]: value }));
        }
    };
    const handleCodingLChange = (e) => {
        const value = e.target.value.replace(/[^a-z]/g, '');
        if (value !== codingAuxL) {
            setFieldUpdated((prevState) => ({ ...prevState, codingL: true, }));
            setCodingAuxL(value)
        }
    };
    const handleTypeChange = (e) => {
        setIndData((prevIndData) => ({ ...prevIndData, type: e.target.value }));
        setStandOp('');
        setNumStand('');
    };
    const handleNumPeriodChange = (e) => {
        const value = e.target.value.replace(/[^0-9]/g, '');
        if (value !== numPeriod) {
            setFieldUpdated((prevState) => ({ ...prevState, period: true }));
            setNumPeriod(value)
        }
    };
    const handleOpPeriodChange = (_event, newValue) => {
        if (newValue !== opPeriod) {
            setFieldUpdated((prevState) => ({ ...prevState, period: true }));
            setOpPeriod(newValue || '');
        }
    };
    const handleNumStandChange = (e) => {
        const value = e.target.value.replace(/[^0-9]/g, '');
        if (value !== numStand) {
            setFieldUpdated((prevState) => ({ ...prevState, standard: true }));
            setNumStand(value)
        }
    };
    const handlStandChange = (_event, newValue) => {
        if (newValue !== standOp) {
            setFieldUpdated((prevState) => ({ ...prevState, standard: true }));
            setStandOp(newValue || '');
        }
    };
    const handleCheckOPtionalChange = (event) => {
        setIndData((prevIndData) => ({ ...prevIndData, optional: event.target.checked }));
    };


    useEffect(() => {
        validateFormType();
    }, [indData.type]);
    useEffect(() => {
        if (fieldUpdated.codingL)
            validateFormCoding();
    }, [codingAuxL, fieldUpdated.codingL]);
    useEffect(() => {
        if (fieldUpdated.indicator_name)
            validateFormName();
    }, [indData.indicator_name, fieldUpdated.indicator_name]);
    useEffect(() => {
        if (fieldUpdated.calc_method)
            validateFormCalc();
    }, [indData.calc_method, fieldUpdated.calc_method]);
    useEffect(() => {
        if (fieldUpdated.period)
            validateFormPeriod();
    }, [numPeriod, opPeriod, fieldUpdated.period]);
    useEffect(() => {
        if (fieldUpdated.standard)
            validateFormStandard();
    }, [numStand, standOp, fieldUpdated.standard]);

    const validateFormType = () => {
        if (indData.type === 'Texto plano') setEnableS(true);
        else setEnableS(false);
        setEnableT(indData.type.trim());
    };
    const validateFormCoding = () => {
        let errorText = '';
        if (!codingAuxL.trim()) {
            errorText += 'Es obligatorio indicar un Codigo.';
        } else {
            setIndData((prevIndData) => ({ ...prevIndData, coding: (indGroupCoding.replace(/\((\d+)\)/, `($1${codingAuxL})`)) }));
        }
        setCodingErrorMessage(errorText)
        setEnableC(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormName = () => {
        let errorText = '';
        if (!indData.indicator_name.trim()) {
            errorText += 'Es obligatorio indicar un nombre.';
        }
        setNameErrorMessage(errorText)
        setEnableN(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormCalc = () => {
        let errorText = '';
        if (!indData.calc_method.trim()) {
            errorText += 'Es obligatorio indicar una forma de cálculo.';
        }
        setCalcErrorMessage(errorText)
        setEnableCa(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormPeriod = () => {
        let errorText = '';
        if (numPeriod <= 0 || !opPeriod.trim()) {
            errorText += 'Es obligatorio indicar una periodicidad.';
        } else {
            setIndData((prevIndData) => ({ ...prevIndData, period: (numPeriod + " " + opPeriod) }));
        }
        setPeriodNumError(numPeriod <= 0);
        setPeriodOpError(!opPeriod.trim());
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
                if (indData.type === 'Porcentaje') {
                    const numStandValue = parseFloat(numStand);
                    if (numStandValue < 0 || numStandValue > 100) {
                        errorText += 'El valor del estándar debe estar entre 0 y 100 para indicadores de tipo Porcentaje.';
                    }
                    else {
                        setIndData((prevIndData) => ({ ...prevIndData, standard: (standOp + " " + numStand) }));
                    }
                }
                else {
                    setIndData((prevIndData) => ({ ...prevIndData, standard: (standOp + " " + numStand) }));
                }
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
        if (indicators && indicators.length > 0 && indicators.find(indicator => indicator.coding === indData.coding)) {
            setErrorMessage('Ya existe un indicador con ese código.');
        }
        else {
            addIndicatorToProcess(indGroupCoding, indData);
            handleCloseModal(true);
        }
    };

    const [codingErrorMessage, setCodingErrorMessage] = React.useState('');
    const [nameErrorMessage, setNameErrorMessage] = React.useState('');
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
                            error={codingErrorMessage}
                            required
                            id="coding"
                            name="coding"
                            label="letra"
                            type="text"
                            color={codingErrorMessage ? 'error' : 'primary'}
                            value={codingAuxL}
                            onChange={handleCodingLChange}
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
                    {codingErrorMessage && (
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
                        error={nameErrorMessage}
                        helperText={nameErrorMessage}
                        required
                        fullWidth
                        id="indicator_name"
                        name="indicator_name"
                        label="Nombre del Indicador"
                        variant="outlined"
                        color={nameErrorMessage ? 'error' : 'primary'}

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
                        error={calcErrorMessage}
                        helperText={calcErrorMessage}
                        required
                        fullWidth
                        id="calc_method"
                        name="calc_method"
                        label="Forma de cálculo"
                        variant="outlined"
                        color={calcErrorMessage ? 'error' : 'primary'}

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
                            onChange={handleNumPeriodChange}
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
                                id="opPeriod"
                                name="opPeriod"
                                label="Frecuencia"
                                color={periodOpError ? 'error' : 'primary'}
                                sx={{ width: '28%' }} />}
                            fullWidth
                            value={opPeriod}
                            onChange={handleOpPeriodChange}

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
                                    onChange={handleNumStandChange}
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