// src/components/processpage/elements/indicators/UpdateIndGroup.jsx
import * as React from 'react';
import { useState, useEffect } from 'react';
import OriginService from '../../../service/OriginService';

// imports for styled components
import { TextField, Autocomplete, Box, Typography, Button, FormControl } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { useDatabase } from '../../../../context/DatabaseContext';

const initialData = {
    coding: '',
    indicator_group_name: '',
    origin: null,
    indicators: [],
    id: ''
}

function UpdateIndGroup({ processName, processCoding, indGroupCoding, handleCloseModal, updateIndGroupToProcess, indicatorGroups }) {
    const [indGroupData, setIndGroupData] = useState(initialData);
    const [origin, setOrigin] = useState([]);
    const { databaseName } = useDatabase();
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

    const fetchOrigin = async () => {
        try {
            const token = localStorage.getItem('token'); // Retrieve the token from localStorage
            
            const response = await OriginService.getAllOrigins(databaseName, token);
            setOrigin(response.originList); // Assuming the list of users is under the key 'userList'
        } catch (error) {
            console.error('Error fetching Data Origin:', error);
        }
    };
    const fetchIndGroupDataByCoding = async (indGroupCoding) => {
        try {
            const indGroupResponse = indicatorGroups.filter(indGroup => indGroup.coding === indGroupCoding);
            const { coding, indicator_group_name, origin, indicators, id } = indGroupResponse[0];
            setIndGroupData({ coding, indicator_group_name, origin, indicators, id });
        } catch (error) {
            console.error('Error fetching indGroup data:', error);
        }
    };
    useEffect(() => {
        fetchIndGroupDataByCoding(indGroupCoding);
        fetchOrigin();
    }, []);

    useEffect(() => {
        validateFormName();
    }, [indGroupData.indicator_group_name]);

    const validateFormName = () => {
        let errorText = '';
        if (!indGroupData.indicator_group_name.trim()) {
            errorText += 'Es obligatorio indicar un nombre.';
            setNameError(true)
        } else { setNameError(false) }
        setNameErrorMessage(errorText)
        setEnableN(!errorText); // Habilita el botón si no hay mensajes de error
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        updateIndGroupToProcess(indGroupData);
        handleCloseModal(true);
    };

    const [nameError, setNameError] = React.useState(false);
    const [nameErrorMessage, setNameErrorMessage] = React.useState('');

    const [enableN, setEnableN] = useState(false);


    return (
        <Grid container spacing={2}>
            <Typography
                component="h1"
                variant="h4"
                textAlign="center"
                sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}

            >
                Actualizar Grupo de Indicadores del Proceso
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
                        helperText={'Una vez creado el grupo de indicadores no se modifica su codificación, deberá borrar y crear de nuevo si desea que cambie.'}
                        value={indGroupCoding}
                        disabled
                    />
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
                        value={indGroupData.origin}
                        onChange={handleResponsibleChange}
                    />
                </FormControl>
                <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={!enableN} // Botón deshabilitado si los campos requeridos no son válidos
                >
                    Actualizar Grupo de Indicadores
                </Button>
            </Box>
        </Grid>
    );
}

export default UpdateIndGroup;