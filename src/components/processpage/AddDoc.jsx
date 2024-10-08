import { useState, useEffect } from 'react';
import UserService from '../service/UserService';
import UnitService from '../service/UnitService';
import ProcessService from '../service/ProcessService';
import { useNavigate } from 'react-router-dom';

import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import { Typography } from "@mui/material";
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import Stack from '@mui/material/Stack';
import MuiCard from '@mui/material/Card';
import { styled } from '@mui/material/styles';
import FormControl from '@mui/material/FormControl'

//
import * as React from 'react';
import dayjs from 'dayjs';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
//



const SignInContainer = styled(Stack)(({ theme }) => ({
    padding: 20,
    marginTop: '8vh',

    '&::before': {
        content: '""',
        display: 'block',
        position: 'absolute',
        zIndex: -1,
        inset: 0,
        backgroundImage:
            'radial-gradient(ellipse at 50% 50%, hsl(210, 100%, 97%), hsl(0, 0%, 100%))',
        backgroundRepeat: 'no-repeat',
        ...theme.applyStyles('dark', {
            backgroundImage:
                'radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))',
        }),
    },
}));

const Card = styled(MuiCard)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    alignSelf: 'center',
    width: '800px',
    padding: theme.spacing(12),
    gap: theme.spacing(2),
    margin: 'auto',
    [theme.breakpoints.up('sm')]: {
        maxWidth: '800px',
    },
    boxShadow:
        'hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px',
    ...theme.applyStyles('dark', {
        boxShadow:
            'hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px',
    }),
}));

const initialData = {
    type: '',
    coding: '',
    attributes: '',
    document_name: '',
    description: '',
    user: null
}

function AddDoc({ processCoding }) {
    const navigate = useNavigate();

    const typeOptions = ['Documento', 'Enlace web'];
    const [docData, setDocData] = useState(initialData);

    const [users, setUsers] = useState([]);

    const [codingAuxN, setCodingAuxN] = useState('');
    const [codingAuxL, setCodingAuxL] = useState('');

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
    };
    /*const handleResponsibleChange = (_event, newValue) => {
        setDocData((prevDocData) => ({
            ...prevDocData,
            user: newValue
        }));
    };*/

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
        fetchUsers();
    }, []);

    useEffect(() => {
        validateFormType();
    }, [docData.type]);
    useEffect(() => {
        validateFormCoding();
    }, [codingAuxN]);
    useEffect(() => {
        validateFormName();
    }, [docData.document_name]);
    useEffect(() => {
        validateFormUser();
    }, [docData.user]);

    const validateFormType = () => {
        let errorText = '';
        if (!docData.type.trim()) {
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
            console.log(codingAuxN + " - " + docData.coding);
            setDocData((prevDocData) => ({ ...prevDocData, coding: (processCoding + codingAuxN + codingAuxL) }));
            console.log(codingAuxN + " - " + docData.coding);
        }
        setCodingErrorMessage(errorText)
        setEnableC(!errorText); // Habilita el botón si no hay mensajes de error
    };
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
        try {
            // Call the register method from UserService
            const token = localStorage.getItem('token');
            const res = await ProcessService.addProcess(docData, token);
            console.log(res);
            if (res.error) {
                setErrorMessage(res.error);
            } else {
                // Limpiar errores previos si todo va bien
                setErrorMessage('');
                // Clear the form fields after successful registration
                setDocData({
                    type: '',
                    coding: '',
                    attributes: '',
                    document_name: '',
                    description: '',
                    user: null
                });
                navigate('/admin/process-management');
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
    const [userError, setUserError] = React.useState(false);
    const [userErrorMessage, setUserErrorMessage] = React.useState('');


    const [errorMessage, setErrorMessage] = useState('');

    const [enableT, setEnableT] = useState(false);
    const [enableC, setEnableC] = useState(false);
    const [enableN, setEnableN] = useState(false);
    const [enableU, setEnableU] = useState(false);

    return (
        <div className="auth-container">
            <CssBaseline enableColorScheme />
            <SignInContainer direction="column" justifyContent="space-between">
                <Card variant="outlined">
                    <Typography
                        component="h1"
                        variant="h4"
                        textAlign="center"
                        sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
                    >
                        Creación del Documento de Referencia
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
                                    error={typeError}
                                    helperText={typeErrorMessage}
                                    required
                                    {...params}
                                    id="type"
                                    name="type"
                                    label="Tipo de Documento"
                                    color={typeError ? 'error' : 'primary'} />}
                                fullWidth

                                value={docData.type}
                                onChange={handleTypeChange}
                            />
                        </FormControl>
                        {docData.type === 'Documento' && (
                            <FormControl>
                                <Box display="flex" alignItems="center">
                                    {enableT && (
                                        <Typography
                                            style={{ marginRight: '8px' }} // Espacio entre Typography y TextField
                                        >
                                            {processCoding}
                                        </Typography>
                                    )}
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
                                                maxLength: 2,           // Limita a 3 caracteres
                                                pattern: '[0-9]*',     // Solo permite números
                                            }
                                        }}
                                        disabled={!enableT}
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
                                        disabled={!enableT}
                                        sx={{ width: '136px' }}
                                    />

                                </Box>
                                {codingError && (
                                    <Typography
                                        style={{ marginTop: '8px', marginLeft: '8px' }} // Espacio entre Typography y TextField
                                        variant='caption'
                                        color='error'
                                    >
                                        {codingErrorMessage}
                                    </Typography>
                                )}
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
                                options={users}
                                getOptionLabel={(option) => option.username || 'Vacio'}     // modificar el option.username por el .process?name correspondiente
                                renderInput={(params) => <TextField
                                    error={userError}
                                    helperText={userErrorMessage}
                                    required
                                    {...params}
                                    id="user"
                                    name="user"
                                    label="Responsable de la Unidad"
                                    color={userError ? 'error' : 'primary'} />}
                                fullWidth

                                value={docData.user}
                                onChange={handleInputChange}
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
                            disabled={!enableT || !enableC || !enableN || !enableU} // Botón deshabilitado si los campos requeridos no son válidos
                        >
                            Crear Documento de Referencia
                        </Button>
                    </Box>
                </Card>
            </SignInContainer>
        </div>
    );
}

export default AddDoc;