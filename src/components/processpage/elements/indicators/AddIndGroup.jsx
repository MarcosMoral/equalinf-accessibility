import { useState, useEffect } from 'react';
import OriginService from '../../../service/OriginService';
import AttributeService from '../../../service/AttributeService';

import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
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
    indicator_group_name: '',
    origin: null,
    attributeList: []
}

function AddIndGroup({ processName, processCoding, handleCloseModal, addIndGroupToProcess, indicatorGroups }) {
    const [indGroupData, setIndGroupData] = useState(initialData);

    const [executionCount, setExecutionCount] = useState(0); // Inicializamos el contador

    const [origin, setOrigin] = useState([]);
    const [attributes, setAttributes] = useState([]);

    const [codingAuxN, setCodingAuxN] = useState('');

    // Manejar cambios en los campos del formulario
    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setIndGroupData((prevIndGroupData) => ({ ...prevIndGroupData, [id]: value }));
    };
    const handleResponsibleChange = (_event, newValue) => {
        setIndGroupData((prevIndGroupData) => ({
            ...prevIndGroupData,
            origin: newValue
        }));
    };
    const handleCheckAttributesChange = (event) => {
        const AttribName = event.target.name;
        const isChecked = event.target.checked;

        setIndGroupData((prevIndData) => {
            const attribute = attributes.find(attr => attr.coding === AttribName); // Encontrar el objeto completo del atributo

            const updatedAttribList = isChecked
                ? [...prevIndData.attributeList, attribute] // Agregar objeto completo si está seleccionado
                : prevIndData.attributeList.filter((attr) => attr !== attribute); // Eliminar por nombre si se deselecciona
            return {
                ...prevIndData,
                attributeList: updatedAttribList,
            };
        });
    };

    const fetchAttrib = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await AttributeService.getAllAttributes(token);
            if (response.attributeList) setAttributes(response.attributeList);
        } catch (error) {
            console.error('Error fetching attributes:', error);
        }
    };
    const fetchOrigin = async () => {
        try {
            const token = localStorage.getItem('token'); // Retrieve the token from localStorage
            const response = await OriginService.getAllOrigins(token);
            setOrigin(response.originList); // Assuming the list of users is under the key 'userList'
        } catch (error) {
            console.error('Error fetching Data Origin:', error);
        }
    };
    useEffect(() => {
        fetchAttrib();
        fetchOrigin();
    }, []);

    useEffect(() => {
        if (executionCount < 6) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormCoding();
    }, [codingAuxN]);
    useEffect(() => {
        validateFormAttrib();
    }, [indGroupData.attributeList]);
    useEffect(() => {
        if (executionCount < 6) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormName();
    }, [indGroupData.indicator_group_name]);
    useEffect(() => {
        if (executionCount < 6) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormOrigin();
    }, [indGroupData.origin]);

    const validateFormCoding = () => {
        let errorText = '';
        if (!codingAuxN.trim()) {
            errorText += 'Es obligatorio indicar un Codigo.';
            setCodingError(true)
        } else {
            setCodingError(false)
            if (indGroupData.attributeList.length === 0) {
                setIndGroupData((prevIndGroupData) => ({ ...prevIndGroupData, coding: ("IND_" + processCoding + "(" + codingAuxN.padStart(2, '0') + ")") }));
            } else {
                setIndGroupData((prevIndGroupData) => ({ ...prevIndGroupData, coding: ("IND_" + processCoding + "(" + codingAuxN.padStart(2, '0') + ")[" + getSelectedAttributes() + "]") }));
            };
        }
        setCodingErrorMessage(errorText)
        setEnableC(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormAttrib = () => {
        if (indGroupData.attributeList.length === 0) {
            setIndGroupData((prevIndGroupData) => ({ ...prevIndGroupData, coding: ("IND_" + processCoding + "(" + codingAuxN.padStart(2, '0') + ")") }));
        } else {
            setIndGroupData((prevIndGroupData) => ({ ...prevIndGroupData, coding: ("IND_" + processCoding + "(" + codingAuxN.padStart(2, '0') + ")[" + getSelectedAttributes() + "]") }));
        };
        setIndGroupData((prevIndGroupData) => ({ ...prevIndGroupData, attributes: (getSelectedAttributes()) }));
    };
    const validateFormName = () => {
        let errorText = '';
        if (!indGroupData.indicator_group_name.trim()) {
            errorText += 'Es obligatorio indicar un nombre.';
            setNameError(true)
        } else { setNameError(false) }
        setNameErrorMessage(errorText)
        setEnableN(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormOrigin = () => {
        let errorText = '';
        if (!indGroupData.origin) {
            errorText += 'Es obligatorio indicar un Responsable.';
            setOriginError(true)
        } else { setOriginError(false) }
        setOriginErrorMessage(errorText)
        setEnableO(!errorText); // Habilita el botón si no hay mensajes de error
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (indicatorGroups.find(indGroup => indGroup.coding === indGroupData.coding)) {
            setErrorMessage('Ya existe un grupo de indicadores con este código.');
        }
        else {
            addIndGroupToProcess(indGroupData);
            handleCloseModal(true);
        }
    };

    const getSelectedAttributes = () => {
        return attributes.filter(attribute => indGroupData.attributeList.some(selected => selected === attribute)) // Verifica si el atributo está en la lista seleccionada
            .map(attribute => attribute.coding)  // Extrae el coding de los seleccionados
            .join('_');                          // Une los codings con "_"
    };

    const [codingError, setCodingError] = React.useState(false);
    const [codingErrorMessage, setCodingErrorMessage] = React.useState('');
    const [nameError, setNameError] = React.useState(false);
    const [nameErrorMessage, setNameErrorMessage] = React.useState('');
    const [originError, setOriginError] = React.useState(false);
    const [originErrorMessage, setOriginErrorMessage] = React.useState('');


    const [errorMessage, setErrorMessage] = useState('');

    const [enableC, setEnableC] = useState(false);
    const [enableN, setEnableN] = useState(false);
    const [enableO, setEnableO] = useState(false);

    return (
        <Grid container spacing={2}>
            <Typography
                component="h1"
                variant="h4"
                textAlign="center"
                sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}

            >
                Añadir Grupo de Indicadores al Proceso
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
                    {attributes.length === 0 && (
                        <Typography variant="body2" color="textSecondary">
                            No hay atributos
                        </Typography>
                    )}
                    <FormGroup>
                        <Box
                            sx={{
                                display: 'flex',
                                flexWrap: 'wrap'
                            }}
                        >
                            {attributes && attributes.map((attr) => (
                                <FormControlLabel
                                    key={attr.coding}
                                    control={
                                        <Checkbox
                                            checked={indGroupData.attributeList.includes(attr)}
                                            onChange={handleCheckAttributesChange}
                                            name={attr.coding}
                                        />
                                    }
                                    label={(attr.coding + ': ' + attr.description) || 'Vacio'}
                                />
                            ))}
                        </Box>
                    </FormGroup>
                </FormControl>
                <FormControl>
                    <TextField
                        error={nameError}
                        helperText={nameErrorMessage}
                        required
                        fullWidth
                        id="indicator_group_name"
                        name="indicator_group_name"
                        label="Nombre del grupo"
                        variant="outlined"
                        color={nameError ? 'error' : 'primary'}

                        value={indGroupData.indicator_group_name}
                        onChange={handleInputChange}
                    />
                </FormControl>
                <FormControl>
                    <Autocomplete
                        options={origin || []}
                        getOptionLabel={(option) => option.origin_name || 'Vacio'}
                        renderInput={(params) => <TextField
                            error={originError}
                            helperText={originErrorMessage}
                            required
                            {...params}
                            id="origin"
                            name="origin"
                            label="Origen de datos"
                            color={originError ? 'error' : 'primary'} />}
                        fullWidth

                        value={indGroupData.origin}
                        onChange={handleResponsibleChange}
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
                    disabled={!enableC || !enableN || !enableO} // Botón deshabilitado si los campos requeridos no son válidos
                >
                    Añadir Grupo de Indicadores
                </Button>
            </Box>
        </Grid>
    );
}

export default AddIndGroup;