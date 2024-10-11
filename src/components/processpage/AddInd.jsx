import { useState, useEffect } from 'react';
import UserService from '../service/UserService';
import DocumentService from '../service/DocumentService';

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
import { get } from 'react-hook-form';

const initialData = {
    type: '',
    coding: '',
    indicator_name: '',
    description: '',
    origin: null
}

function AddInd({ processCoding, handleCloseModal, addDocumentToProcess }) {
    const [indData, setIndData] = useState(initialData);

    const [executionCount, setExecutionCount] = useState(0); // Inicializamos el contador

    const [origin, setOrigin] = useState([]);

    const [codingAuxN, setCodingAuxN] = useState('');
    const [codingAuxL, setCodingAuxL] = useState('');
    
    // Manejar cambios en los campos del formulario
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
            const token = localStorage.getItem('token'); // Retrieve the token from localStorage
            const response = await UserService.getAllUsers(token);
            setOrigin(response.userList); // Assuming the list of users is under the key 'userList'
        } catch (error) {
            console.error('Error fetching Data Origin:', error);
        }
    };
    useEffect(() => {
        fetchOrigin();
    }, []);

    useEffect(() => {
        if (executionCount < 8) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormType();
    }, [indData.type]);
    useEffect(() => {
        if (executionCount < 8) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormCoding();
    }, [codingAuxN, codingAuxL]);
    useEffect(() => {
        if (executionCount < 8) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormName();
    }, [indData.indicator_name]);
    useEffect(() => {
        if (executionCount < 8) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormOrigin();
    }, [indData.origin]);

    const validateFormType = () => {
        let errorText = '';
        if (!indData.type.trim()) {
            errorText += 'Es obligatorio seleccionar un tipo de proceso.';
            setTypeError(true)
        } else { setTypeError(false) }
        setTypeErrorMessage(errorText)
        setEnableT(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormCoding = () => {
        let errorText = '';
        if (!codingAuxN.trim()) {
            errorText += 'Es obligatorio indicar un Codigo.';
            setCodingError(true)
        } else {
            setCodingError(false)
            setIndData((prevIndData) => ({ ...prevIndData, coding: ("IND_" + processCoding + "(" + codingAuxN.padStart(2, '0') + codingAuxL + ")") }));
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
    const validateFormOrigin = () => {
        let errorText = '';
        if (!indData.origin) {
            errorText += 'Es obligatorio indicar un Responsable.';
            setOriginError(true)
        } else { setOriginError(false) }
        setOriginErrorMessage(errorText)
        setEnableU(!errorText); // Habilita el botón si no hay mensajes de error
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            console.log("Data sended:", indData);
            // Call the register method from OriginService
            const token = localStorage.getItem('token');
            const res = await DocumentService.addDocument(indData, token);
            console.log(res);
            if (res.error) {
                setErrorMessage(res.error);
            } else {
                // Limpiar errores previos si todo va bien
                setErrorMessage('');
                // Clear the form fields after successful registration
                setIndData(initialData);
                // Cerrar popup y devolver el res al AddProcess
                if (res.indicator) {
                    addDocumentToProcess(res.indicator);
                }
                handleCloseModal();
            }
        } catch (error) {
            setErrorMessage('Error al registrar el usuario');
            console.error(error);
        }
    };

    const [typeError, setTypeError] = React.useState(false);
    const [typeErrorMessage, setTypeErrorMessage] = React.useState('');
    const [codingError, setCodingError] = React.useState(false);
    const [codingErrorMessage, setCodingErrorMessage] = React.useState('');
    const [nameError, setNameError] = React.useState(false);
    const [nameErrorMessage, setNameErrorMessage] = React.useState('');
    const [originError, setOriginError] = React.useState(false);
    const [originErrorMessage, setOriginErrorMessage] = React.useState('');


    const [errorMessage, setErrorMessage] = useState('');

    const [enableT, setEnableT] = useState(false);
    const [enableC, setEnableC] = useState(false);
    const [enableN, setEnableN] = useState(false);
    const [enableO, setEnableU] = useState(false);

    return (
        <Grid container spacing={2}>
            <Typography
                component="h1"
                variant="h4"
                textAlign="center"
                sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}

            >
                Creación del Indicador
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
                            {"IND_" + processCoding}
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
                                    maxLength: 2,           // Limita a 2 caracteres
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
                                setCodingAuxL(e.target.value.replace(/[^a-zA-Z]/g, ''))
                            }}
                            slotProps={{
                                htmlInput: {
                                    maxLength: 1,           // Limita a 3 caracteres
                                    pattern: '[a-zA-Z]?',     // Solo permite números
                                }
                            }}
                            sx={{ width: '136px' }}
                        />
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
                        label="Descripción del Indicador de Referencia"
                        variant="outlined"
                        multiline
                        rows={4}

                        value={indData.description}
                        onChange={handleInputChange}
                    />
                </FormControl>
                <FormControl>
                    <Autocomplete
                        options={origin}
                        getOptionLabel={(option) => option.username || 'Vacio'}     // modificar el option.username por el .process?name correspondiente
                        renderInput={(params) => <TextField
                            error={originError}
                            helperText={originErrorMessage}
                            required
                            {...params}
                            id="origin"
                            name="origin"
                            label="Responsable de actualización"
                            color={originError ? 'error' : 'primary'} />}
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
                        <FormControlLabel value="Numérico" control={<Radio />} label="Numérico (entero o decimal)"/>
                        <FormControlLabel value="Porcentaje" control={<Radio />} label="Porcentaje (entre 0% y 100%)"/>
                        <FormControlLabel value="Booleano" control={<Radio />} label="Booleano (sí/no)"/>
                    </RadioGroup>
                </FormControl>
                <FormControl>
                    {errorMessage && <Typography color="error">{errorMessage}</Typography>}
                </FormControl>
                <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={!enableT || !enableC || !enableN || !enableO} // Botón deshabilitado si los campos requeridos no son válidos
                >
                    Crear Indicador de Referencia
                </Button>
            </Box>
        </Grid>
    );
}

export default AddInd;