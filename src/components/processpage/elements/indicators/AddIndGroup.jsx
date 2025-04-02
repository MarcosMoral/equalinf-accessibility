// src/components/processpage/elements/indicators/AddIndGroup.jsx
import * as React from 'react';
import { useState, useEffect } from 'react';
import OriginService from '../../../service/OriginService';
import AttributeService from '../../../service/AttributeService';

// imports for styled components
import { TextField, Autocomplete, Box, Typography, Button, FormControl } from '@mui/material';
import Grid from '@mui/material/Grid2';

// imports for checkboxe components
import { FormGroup, FormControlLabel, Checkbox, FormLabel } from '@mui/material';


const initialData = {
    coding: '',
    indicator_group_name: '',
    origin: null,
    attributeList: []
}

function AddIndGroup({ processName, processCoding, handleCloseModal, addIndGroupToProcess, indicatorGroups }) {
    const [indGroupData, setIndGroupData] = useState(initialData);

    const [origin, setOrigin] = useState([]);
    const [attributes, setAttributes] = useState([]);

    const [codingAuxN, setCodingAuxN] = useState('');

    const [fieldUpdated, setFieldUpdated] = useState({
        codingN: false,
        indicator_group_name: false,
        origin: false,
    });

    // Manejar cambios en los campos del formulario
    const handleInputChange = (e) => {
        const { id, value } = e.target;
        if (value !== indGroupData[id]) {
            setFieldUpdated((prevState) => ({ ...prevState, [id]: true, }));
            setIndGroupData((prevIndGroupData) => ({ ...prevIndGroupData, [id]: value }));
        }
    };
    const handleCodingNChange = (e) => {
        const value = e.target.value.replace(/[^0-9]/g, '');
        if (value !== codingAuxN) {
            setFieldUpdated((prevState) => ({ ...prevState, codingN: true, }));
            setCodingAuxN(value)
        }
    };
    const handleResponsibleChange = (_event, newValue) => {
        if (newValue !== indGroupData.origin) {
            setFieldUpdated((prevState) => ({ ...prevState, origin: true, }));
            setIndGroupData((prevIndGroupData) => ({ ...prevIndGroupData, origin: newValue }));
        }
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
            const databaseName = localStorage.getItem('databaseName');
            const response = await AttributeService.getAllAttributes(databaseName, token);
            if (response.attributeList) setAttributes(response.attributeList);
        } catch (error) {
            console.error('Error fetching attributes:', error);
        }
    };
    const fetchOrigin = async () => {
        try {
            const token = localStorage.getItem('token'); // Retrieve the token from localStorage
            const databaseName = localStorage.getItem('databaseName');
            const response = await OriginService.getAllOrigins(databaseName, token);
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
        if (fieldUpdated.codingN)
            validateFormCoding();
    }, [codingAuxN, fieldUpdated.codingN]);
    useEffect(() => {
        validateFormAttrib();
    }, [indGroupData.attributeList]);
    useEffect(() => {
        if (fieldUpdated.indicator_group_name)
            validateFormName();
    }, [indGroupData.indicator_group_name, fieldUpdated.indicator_group_name]);
    useEffect(() => {
        if (fieldUpdated.origin)
            validateFormOrigin();
    }, [indGroupData.origin, fieldUpdated.origin]);

    const validateFormCoding = () => {
        let errorText = '';
        if (!codingAuxN.trim()) {
            errorText += 'Es obligatorio indicar un Codigo.';
        } else {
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
        }
        setNameErrorMessage(errorText)
        setEnableN(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormOrigin = () => {
        let errorText = '';
        if (!indGroupData.origin) {
            errorText += 'Es obligatorio indicar un Responsable.';
        }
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

    const [codingErrorMessage, setCodingErrorMessage] = React.useState('');
    const [nameErrorMessage, setNameErrorMessage] = React.useState('');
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
                            error={codingErrorMessage}
                            required
                            id="coding"
                            name="coding"
                            label="Codificación"
                            type="text"
                            color={codingErrorMessage ? 'error' : 'primary'}
                            value={codingAuxN}
                            onChange={handleCodingNChange}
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
                        error={nameErrorMessage}
                        helperText={nameErrorMessage}
                        required
                        fullWidth
                        id="indicator_group_name"
                        name="indicator_group_name"
                        label="Nombre del grupo"
                        variant="outlined"
                        color={nameErrorMessage ? 'error' : 'primary'}

                        value={indGroupData.indicator_group_name}
                        onChange={handleInputChange}
                    />
                </FormControl>
                <FormControl>
                    <Autocomplete
                        options={origin || []}
                        getOptionLabel={(option) => option.origin_name || 'Vacio'}
                        renderInput={(params) => <TextField
                            error={originErrorMessage}
                            helperText={originErrorMessage}
                            required
                            {...params}
                            id="origin"
                            name="origin"
                            label="Origen de datos"
                            color={originErrorMessage ? 'error' : 'primary'} />}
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