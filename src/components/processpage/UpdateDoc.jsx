import { useState, useEffect } from 'react';
import UserService from '../service/UserService';

import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import { Typography } from "@mui/material";
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl'

//
import * as React from 'react';
//

import Grid from '@mui/material/Grid2';

const initialData = {
    type: '',
    coding: '',
    attributes: '',
    document_name: '',
    description: '',
    user: null,
}

function UpdateDoc({ docCoding, handleCloseModal, updateDocumentToProcess, documents }) {
    const typeOptions = ['Documento', 'Enlace web'];
    const [docData, setDocData] = useState(initialData);

    const [users, setUsers] = useState([]);

    // Manejar cambios en los campos del formulario
    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setDocData((prevDocData) => ({ ...prevDocData, [id]: value }));
    };
    const handleTypeChange = (_event, newValue) => {

        setDocData((prevDocData) => ({
            ...prevDocData,
            type: newValue || ''
        }));
        if (newValue === 'Enlace web') {
            setDocData((prevDocData) => ({
                ...prevDocData,
                coding: ''
            }));
        }
        else {
            setDocData((prevDocData) => ({
                ...prevDocData,
                coding: docCoding
            }));
        }

    };
    const handleResponsibleChange = (_event, newValue) => {
        setDocData((prevDocData) => ({
            ...prevDocData,
            user: newValue
        }));
    };

    const fetchDocDataByCoding = async (docCoding) => {
        try {
            const docResponse = documents.filter(document => document.coding === docCoding);
            const { type, coding, attributes, document_name, description, user } = docResponse[0];
            setDocData({ type, coding, attributes, document_name, description, user });
        } catch (error) {
            console.error('Error fetching document data:', error);
        }
    };
    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem('token'); // Retrieve the token from localStorage
            const response = await UserService.getAllUsers(token);
            setUsers(response.userList); // Assuming the list of users is under the key 'userList'
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    };
    useEffect(() => {
        fetchDocDataByCoding(docCoding);
        fetchUsers();
    }, []);

    useEffect(() => {
        validateFormName();
    }, [docData.document_name]);
    useEffect(() => {
        validateFormUser();
    }, [docData.user]);


    const validateFormName = () => {
        let errorText = '';
        if (!docData.document_name.trim()) {
            errorText += 'Es obligatorio indicar un nombre.';
            setNameError(true)
        } else { setNameError(false) }
        setNameErrorMessage(errorText)
        setEnableN(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormUser = () => {
        let errorText = '';
        if (!docData.user) {
            errorText += 'Es obligatorio indicar un Responsable.';
            setUserError(true)
        } else { setUserError(false) }
        setUserErrorMessage(errorText)
        setEnableU(!errorText); // Habilita el botón si no hay mensajes de error
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        updateDocumentToProcess(docData);
        handleCloseModal();
    };

    const [nameError, setNameError] = React.useState(false);
    const [nameErrorMessage, setNameErrorMessage] = React.useState('');
    const [userError, setUserError] = React.useState(false);
    const [userErrorMessage, setUserErrorMessage] = React.useState('');

    const [enableN, setEnableN] = useState(false);
    const [enableU, setEnableU] = useState(false);


    return (
        <Grid container spacing={2}>
            <Typography
                component="h1"
                variant="h4"
                textAlign="center"
                sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}

            >
                Actualizar Documento de Referencia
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
                    <Autocomplete
                        options={typeOptions}
                        renderInput={(params) => <TextField
                            required
                            {...params}
                            id="type"
                            name="type"
                            label="Tipo de Documento" />}
                        fullWidth

                        disabled
                        value={docData.type}
                        onChange={handleTypeChange}
                    />
                </FormControl>
                {docData.type === 'Documento' && (
                    <FormControl>
                        <TextField
                            required
                            id="coding"
                            name="coding"
                            label="Codificación"
                            type="text"
                            value={docCoding}
                            disabled
                        />
                    </FormControl>
                )}
                <FormControl>
                    <TextField
                        error={nameError}
                        helperText={nameErrorMessage}
                        required
                        fullWidth
                        id="document_name"
                        name="document_name"
                        label="Nombre del Documento de Referencia"
                        variant="outlined"
                        color={nameError ? 'error' : 'primary'}

                        value={docData.document_name}
                        onChange={handleInputChange}
                    />
                </FormControl>
                <FormControl>
                    <TextField
                        fullWidth
                        id="description"
                        name="description"
                        label="Descripción del Documento de Referencia"
                        variant="outlined"
                        multiline
                        rows={4}

                        value={docData.description}
                        onChange={handleInputChange}
                    />
                </FormControl>
                <FormControl>
                    <Autocomplete
                        options={users || []}
                        getOptionLabel={(option) => option.username || 'Vacio'}     // modificar el option.username por el .process?name correspondiente
                        renderInput={(params) => <TextField
                            error={userError}
                            helperText={userErrorMessage}
                            required
                            {...params}
                            id="user"
                            name="user"
                            label="Responsable de actualización"
                            color={userError ? 'error' : 'primary'} />}
                        fullWidth

                        value={docData.user}
                        onChange={handleResponsibleChange}
                    />
                </FormControl>
                <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={!enableN || !enableU} // Botón deshabilitado si los campos requeridos no son válidos
                >
                    Actualizar documento de referencia
                </Button>
            </Box>
        </Grid>
    );
}

export default UpdateDoc;