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
    category: '',
    father: null,
    process_type: '',
    codex: '',
    process_name: '',
    responsible_unit: null,
    version: '',
    approval_date: null
}

function AddProcessPage() {
    const navigate = useNavigate();

    const categoryOptions = ['Proceso', 'Subproceso'];
    const typeOptions = ['Estratégico', 'Clave', 'Soporte'];
    const [processData, setProcessData] = useState(initialData);

    const [processes, setProcesses] = useState([]);
    const [units, setUnits] = useState([]);

    // Manejar cambios en los campos del formulario
    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setProcessData((prevProcessData) => ({ ...prevProcessData, [id]: value }));
    };
    const handleImputChangeCategory = (_event, newValue) => {
        setProcessData((prevProcessData) => ({
            ...prevProcessData,
            category: newValue || '' // Update the 'category' field with the selected value
        }));
    };
    const handleImputChangeType = (_event, newValue) => {
        setProcessData((prevProcessData) => ({
            ...prevProcessData,
            process_type: newValue || '' // Update the 'category' field with the selected value
        }));
    };
    const handleFatherChange = (_event, newValue) => {
        setProcessData((prevProcessData) => ({
            ...prevProcessData,
            father: newValue
        }));
    };
    const handleResponsibleChange = (_event, newValue) => {
        setProcessData((prevProcessData) => ({
            ...prevProcessData,
            responsible_unit: newValue
        }));
    };
    const handleDateChange = (newValue) => {
        setProcessData((prevData) => ({
            ...prevData,
            approval_date: newValue, // Almacena el valor tal como lo selecciona el usuario
        }));
    };


    const fetchProcesses = async () => {
        try {
            const token = localStorage.getItem('token'); // Retrieve the token from localStorage
            const response = await ProcessService.getAllProcesses(token);
            setProcesses(response.processList); // Assuming the list of users is under the key 'userList'
            console.log(response);
        } catch (error) {
            console.error('Error fetching process:', error);
        }
    };
    const fetchUnits = async () => {
        try {
            const token = localStorage.getItem('token'); // Retrieve the token from localStorage
            const response = await UnitService.getAllUnits(token);
            setUnits(response.unitList); // Assuming the list of users is under the key 'userList'
        } catch (error) {
            console.error('Error fetching process:', error);
        }
    };
    useEffect(() => {
        fetchProcesses();
        fetchUnits();
    }, []);

    const [executionCount, setExecutionCount] = useState(0); // Inicializamos el contador
    // Función para validar el formulario dinámicamente
    useEffect(() => {
        /*if (executionCount < 16) {  // Solo ejecuta la lógica a partir de la novena ejecución
            // Si es la primera renderización, no hacemos nada y cambiamos el flag
            setExecutionCount(prevCount => prevCount + 1);
            return;
        }*/
        validateFormCategory();
    }, [processData.category]);
    useEffect(() => {
        /*if (executionCount < 16) {  // Solo ejecuta la lógica a partir de la novena ejecución
            // Si es la primera renderización, no hacemos nada y cambiamos el flag
            setExecutionCount(prevCount => prevCount + 1);
            return;
        }*/
        validateFormFather();
    }, [processData.father]);
    useEffect(() => {
        /*if (executionCount < 16) {  // Solo ejecuta la lógica a partir de la novena ejecución
            // Si es la primera renderización, no hacemos nada y cambiamos el flag
            setExecutionCount(prevCount => prevCount + 1);
            return;
        }*/
        validateFormCodex();
    }, [processData.codex]);
    useEffect(() => {
        /*if (executionCount < 16) {  // Solo ejecuta la lógica a partir de la novena ejecución
            // Si es la primera renderización, no hacemos nada y cambiamos el flag
            setExecutionCount(prevCount => prevCount + 1);
            return;
        }*/
        validateFormType();
    }, [processData.process_type]);
    useEffect(() => {
        /*if (executionCount < 16) {  // Solo ejecuta la lógica a partir de la novena ejecución
            // Si es la primera renderización, no hacemos nada y cambiamos el flag
            setExecutionCount(prevCount => prevCount + 1);
            return;
        }*/
        validateFormName();
    }, [processData.process_name]);
    useEffect(() => {
        /*if (executionCount < 16) {  // Solo ejecuta la lógica a partir de la novena ejecución
            // Si es la primera renderización, no hacemos nada y cambiamos el flag
            setExecutionCount(prevCount => prevCount + 1);
            return;
        }*/
        validateFormUnit();
    }, [processData.responsible_unit]);
    useEffect(() => {
        /*if (executionCount < 16) {  // Solo ejecuta la lógica a partir de la novena ejecución
            // Si es la primera renderización, no hacemos nada y cambiamos el flag
            setExecutionCount(prevCount => prevCount + 1);
            return;
        }*/
        validateFormVersion();
    }, [processData.responsible_unit]);
    useEffect(() => {
        /*if (executionCount < 16) {  // Solo ejecuta la lógica a partir de la novena ejecución
            // Si es la primera renderización, no hacemos nada y cambiamos el flag
            setExecutionCount(prevCount => prevCount + 1);
            return;
        }*/
        validateFormDate();
    }, [processData.approval_date]);


    const validateFormCategory = () => {
        let errorText = '';
        if (!processData.category.trim()) {
            errorText += 'Es obligatorio seleccionar una categoría.';
            setCategoryError(true)
        } else { setCategoryError(false) }
        setCategoryErrorMessage(errorText)
        setEnableCa(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormFather = () => {
        let errorText = '';
        if (!processData.father) {
            errorText += 'Es obligatorio indicar un Responsable.';
            setProcessesError(true)
        } else { setProcessesError(false) }
        setProcessesErrorMessage(errorText)
        setEnableF(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormCodex = () => {
        let errorText = '';
        if (!processData.process_name.trim()) {
            errorText += 'Es obligatorio indicar un nombre.';
            setCodexError(true)
        } else { setCodexError(false) }
        setCodexErrorMessage(errorText)
        setEnableCo(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormType = () => {
        let errorText = '';
        if (!processData.process_type.trim()) {
            errorText += 'Es obligatorio seleccionar un tipo de proceso.';
            setTypeError(true)
        } else { setTypeError(false) }
        setTypeErrorMessage(errorText)
        setEnableT(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormName = () => {
        let errorText = '';
        if (!processData.process_name.trim()) {
            errorText += 'Es obligatorio indicar un nombre.';
            setNameError(true)
        } else { setNameError(false) }
        setNameErrorMessage(errorText)
        setEnableN(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormUnit = () => {
        let errorText = '';
        if (!processData.responsible_unit) {
            errorText += 'Es obligatorio indicar una uunidad responsable.';
            setUnitsError(true)
        } else { setUnitsError(false) }
        setUnitsErrorMessage(errorText)
        setEnableU(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormVersion = () => {
        let errorText = '';
        if (!processData.version.trim()) {
            errorText += 'Es obligatorio indicar una version.';
            setVersionError(true)
        } else { setVersionError(false) }
        setVersionErrorMessage(errorText)
        setEnableV(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormDate = () => {
        let errorText = '';
        if (!processData.approval_date) {
            errorText += 'Es obligatorio indicar una version.';
            setDateError(true)
        } else { setDateError(false) }
        setDateErrorMessage(errorText)
        setEnableD(!errorText); // Habilita el botón si no hay mensajes de error
    };

    const getMysqlFormattedDate = () => {
        return processData.approval_date ? processData.approval_date.format('YYYY-MM-DD') : null;
    };

    const sendDataToBackend = async () => {
        const dataToSend = {
            ...processData,
            approval_date: getMysqlFormattedDate(), // Asegúrate de enviar el formato correcto para MySQL
        };

        // Aquí puedes enviar los datos a tu backend usando fetch, axios, etc.
        console.log("Data to send:", dataToSend);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validación final antes de enviar
        if (!enableCa || !enableF || !enableCo || !enableT || !enableN || !enableU || !enableV || !enableD) return;

        try {
            console.log(processData)
            sendDataToBackend()
            // Call the register method from UserService
            const token = localStorage.getItem('token');
            const res = await UserService.register(processData, token);
            console.log(res);
            if (res.error) {
                setErrorMessage(res.error);
            } else {
                // Limpiar errores previos si todo va bien
                setErrorMessage('');
                // Clear the form fields after successful registration
                setProcessData({
                    category: ''
                });
                navigate('/admin/user-management');
            }
        } catch (error) {
            setErrorMessage('Error al registrar el usuario');
            console.error(error);
        }
    };

    const [categoryError, setCategoryError] = React.useState(false);
    const [categoryErrorMessage, setCategoryErrorMessage] = React.useState('');
    const [processesError, setProcessesError] = React.useState(false);
    const [processesErrorMessage, setProcessesErrorMessage] = React.useState('');
    const [codexError, setCodexError] = React.useState(false);
    const [codexErrorMessage, setCodexErrorMessage] = React.useState('');
    const [typeError, setTypeError] = React.useState(false);
    const [typeErrorMessage, setTypeErrorMessage] = React.useState('');
    const [nameError, setNameError] = React.useState(false);
    const [nameErrorMessage, setNameErrorMessage] = React.useState('');
    const [unitsError, setUnitsError] = React.useState(false);
    const [unitsErrorMessage, setUnitsErrorMessage] = React.useState('');
    const [versionError, setVersionError] = React.useState(false);
    const [versionErrorMessage, setVersionErrorMessage] = React.useState('');
    const [dateError, setDateError] = React.useState(false);
    const [dateErrorMessage, setDateErrorMessage] = React.useState('');

    const [errorMessage, setErrorMessage] = useState('');

    const [enableCa, setEnableCa] = useState(false);
    const [enableF, setEnableF] = useState(false);
    const [enableCo, setEnableCo] = useState(false);
    const [enableT, setEnableT] = useState(false);
    const [enableN, setEnableN] = useState(false);
    const [enableU, setEnableU] = useState(false);
    const [enableV, setEnableV] = useState(false);
    const [enableD, setEnableD] = useState(false);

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
                        Creación del Proceso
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
                                options={categoryOptions}
                                renderInput={(params) => <TextField
                                    error={categoryError}
                                    helperText={categoryErrorMessage}
                                    required
                                    {...params}
                                    id="category"
                                    name="category"
                                    label="Categoría"
                                    color={categoryError ? 'error' : 'primary'} />}
                                fullWidth

                                value={processData.category}
                                onChange={handleImputChangeCategory}
                            />
                        </FormControl>
                        <FormControl>
                            <Autocomplete
                                options={processes}
                                getOptionLabel={(option) => option.process_name || 'Vacio'}     // modificar el option.username por el .process?name correspondiente
                                renderInput={(params) => <TextField
                                    error={processesError}
                                    helperText={processesErrorMessage}
                                    required
                                    {...params}
                                    id="father"
                                    name="father"
                                    label="Proceso padre"
                                    color={processesError ? 'error' : 'primary'} />}
                                fullWidth

                                value={processData.father}
                                onChange={handleFatherChange}
                                disabled={processes === undefined}
                            />
                        </FormControl>
                        <FormControl>
                            <TextField
                                error={codexError}
                                helperText={codexErrorMessage}
                                required
                                fullWidth
                                id="codex"
                                name="codex"
                                label="Codificación"
                                type="number"
                                color={codexError ? 'error' : 'primary'}

                                value={processData.codex}
                                onChange={handleInputChange}
                            />
                        </FormControl>
                        <FormControl>
                            <Autocomplete
                                options={typeOptions}
                                renderInput={(params) => <TextField
                                    error={typeError}
                                    helperText={typeErrorMessage}
                                    required
                                    {...params}
                                    id="process_type"
                                    name="process_type"
                                    label="Tipo de Proceso"
                                    color={typeError ? 'error' : 'primary'} />}
                                fullWidth

                                value={processData.process_type}
                                onChange={handleImputChangeType}
                            />
                        </FormControl>
                        <FormControl>
                            <TextField
                                error={nameError}
                                helperText={nameErrorMessage}
                                required
                                fullWidth
                                id="process_name"
                                name="process_name"
                                label="Nombre del Proceso"
                                variant="outlined"
                                color={nameError ? 'error' : 'primary'}

                                value={processData.process_name}
                                onChange={handleInputChange}
                            />
                        </FormControl>
                        <FormControl>
                            <Autocomplete
                                options={units}
                                getOptionLabel={(option) => option.unit_name || 'Vacio'}     // modificar el option.username por el .process?name correspondiente
                                renderInput={(params) => <TextField
                                    error={unitsError}
                                    helperText={unitsErrorMessage}
                                    required
                                    {...params}
                                    id="responsible_unit"
                                    name="responsible_unit"
                                    label="Unidad resonsable"
                                    color={unitsError ? 'error' : 'primary'} />}
                                fullWidth

                                value={processData.responsible_unit}
                                onChange={handleResponsibleChange}
                            />
                        </FormControl>
                        <FormControl>
                            <TextField
                                error={versionError}
                                helperText={versionErrorMessage}
                                required
                                fullWidth
                                id="version"
                                name="version"
                                label="Versión"
                                variant="outlined"
                                color={versionError ? 'error' : 'primary'}

                                value={processData.version}
                                onChange={handleInputChange}
                            />
                        </FormControl>
                        <FormControl>
                            <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="es"> {/* Cambia el idioma al español */}
                                <DatePicker
                                    label="Fecha de aprobación"

                                    format="DD/MM/YYYY" // Cambia el formato de visualización a DD/MM/YYYY
                                    slotProps={{
                                        textField: {
                                            required: true,             // Campo requerido
                                            error: dateError,           // Indica si hay un error
                                            helperText: dateErrorMessage, // Mensaje de error
                                            id: "approval_date",        // ID del campo de texto
                                            name: "approval_date",      // Nombre del campo de texto
                                            color: dateError ? 'error' : 'primary', // Cambia el color según haya error o no
                                        },
                                    }}

                                    value={processData.approval_date}
                                    onChange={handleDateChange}
                                />
                            </LocalizationProvider>
                        </FormControl>

                        <FormControl>
                            {errorMessage && <Typography color="error">{errorMessage}</Typography>}
                        </FormControl>
                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            onClick={handleSubmit}
                            disabled={!enableCa || !enableF || !enableCo || !enableT || !enableN || !enableU || !enableV || !enableD} // Botón deshabilitado si el formulario no es válido
                        >
                            Crear Proceso
                        </Button>
                    </Box>
                </Card>
            </SignInContainer>
        </div>
    );
}

export default AddProcessPage;