import { useState, useEffect } from 'react';
import OriginService from '../service/OriginService';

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
    origin: null
};

function UpdateInd({ processName, processCoding, indCoding, handleCloseModal, updateIndicatorToProcess, indicators }) {
    const [indData, setIndData] = useState(initialData);
    const [origin, setOrigin] = useState([]);


    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setIndData((prevIndData) => ({ ...prevIndData, [id]: value }));
    };

    const handleResponsibleChange = (_event, newValue) => {
        setIndData((prevIndData) => ({
            ...prevIndData,
            origin: newValue
        }));
    };

    const handleTypeChange = (e) => {
        setIndData((prevIndData) => ({ ...prevIndData, type: e.target.value }));
    };

    const fetchOrigin = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await OriginService.getAllOrigins(token);
            setOrigin(response.originList);
        } catch (error) {
            console.error('Error fetching Data Origin:', error);
        }
    };

    const fetchIndDataByCoding = async (indCoding) => {
        try {
            const indResponse = indicators.filter(indicator => indicator.coding === indCoding);
            const { type, coding, indicator_name, description, origin } = indResponse[0];
            setIndData({ type, coding, indicator_name, description, origin });
        } catch (error) {
            console.error('Error fetching indicator data:', error);
        }
    };

    useEffect(() => {
        fetchIndDataByCoding(indCoding);
        fetchOrigin();
    }, []);

    useEffect(() => {
        validateFormName();
    }, [indData.indicator_name]);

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

    const handleSubmit = async (e) => {
        e.preventDefault();
        updateIndicatorToProcess(indData);
        handleCloseModal(true);
    };

    const [nameError, setNameError] = useState(false);
    const [nameErrorMessage, setNameErrorMessage] = useState('');

    const [enableN, setEnableN] = useState(false);

    return (
        <Grid container spacing={2}>
            <Typography
                component="h1"
                variant="h4"
                textAlign="center"
                sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
            >
                Actualizar Indicador del Proceso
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
                    <Autocomplete
                        disableClearable
                        options={origin || []}
                        getOptionLabel={(option) => option.origin_name || 'Vacio'}
                        renderInput={(params) => <TextField
                            required
                            {...params}
                            id="origin"
                            name="origin"
                            label="Origen de datos" />}
                        fullWidth
                        value={indData.origin}
                        onChange={handleResponsibleChange}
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
                    </RadioGroup>
                </FormControl>
                <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={!enableN}
                >
                    Actualizar Indicador
                </Button>
            </Box>
        </Grid>
    );
}

export default UpdateInd;
