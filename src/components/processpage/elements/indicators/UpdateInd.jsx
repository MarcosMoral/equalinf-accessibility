import { useState, useEffect } from 'react';
import OriginService from '../../../service/OriginService';

import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import { Typography } from "@mui/material";
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import Grid from '@mui/material/Grid2';

const initialData = {
    type: '',
    coding: '',
    indicator_name: '',
    description: '',
    calcMethod: '',
    period: '',
    standard: ''
};

function UpdateInd({ indGroupName, indGroupCoding, indCoding, handleCloseModal, updateIndicator, indicators }) {
    const [indData, setIndData] = useState(initialData);


    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setIndData((prevIndData) => ({ ...prevIndData, [id]: value }));
    };

    const handleTypeChange = (e) => {
        setIndData((prevIndData) => ({ ...prevIndData, type: e.target.value }));
    };

    const fetchIndDataByCoding = async (indCoding) => {
        try {
            const indResponse = indicators.filter(indicator => indicator.coding === indCoding);
            const { type, coding, indicator_name, description, calcMethod, period, standard } = indResponse[0];
            setIndData({ type, coding, indicator_name, description, calcMethod, period, standard });
        } catch (error) {
            console.error('Error fetching indicator data:', error);
        }
    };

    useEffect(() => {
        fetchIndDataByCoding(indCoding);
    }, []);

    useEffect(() => {
        validateFormName();
    }, [indData.indicator_name]);
    useEffect(() => {
        validateFormCalc();
    }, [indData.calcMethod]);
    useEffect(() => {
        validateFormPeriod();
    }, [indData.period]);
    useEffect(() => {
        validateFormStandard();
    }, [indData.standard]);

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
        updateIndicator(indGroupCoding, indData);
        handleCloseModal(true);
    };

    const [nameError, setNameError] = useState(false);
    const [nameErrorMessage, setNameErrorMessage] = useState('');
    const [calcError, setCalcError] = useState(false);
    const [calcErrorMessage, setCalcErrorMessage] = useState('');
    const [periodError, setPeriodError] = useState(false);
    const [periodErrorMessage, setPeriodErrorMessage] = useState('');
    const [standError, setStandError] = useState(false);
    const [standErrorMessage, setStandErrorMessage] = useState('');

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
