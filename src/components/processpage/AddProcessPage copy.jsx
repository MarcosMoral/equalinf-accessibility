import { useState, useEffect } from 'react';
import UserService from '../service/UserService';
import UnitService from '../service/UnitService';
import { useNavigate } from 'react-router-dom';

import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import { Paper, Typography } from "@mui/material";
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


const initialData = {
    approval_date: null
}

function AddProcessPage() {
    const navigate = useNavigate();

    const [processData, setProcessData] = useState(initialData);

    const [errorMessage, setErrorMessage] = useState('');

    const [enableD, setEnableD] = useState(false);

    useEffect(() => {
        validateFormDate();
    }, [processData.approval_date]);

    const validateFormDate = () => {
        let errorText = '';
        if (!processData.approval_date) {
            errorText += 'Es obligatorio indicar una version.';
            setDateError(true)
        } else { setDateError(false) }
        setDateErrorMessage(errorText)
        setEnableD(!errorText); // Habilita el botón si no hay mensajes de error
    };


    const handleDateChange = (newValue) => {
        setProcessData((prevData) => ({
            ...prevData,
            approval_date: newValue, // Almacena el valor tal como lo selecciona el usuario
        }));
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
        if (!enableD) return;

        try {
            sendDataToBackend()
            console.log(processData)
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
                    approval_date: null
                });
                navigate('/admin/user-management');
            }
        } catch (error) {
            setErrorMessage('Error al registrar el usuario');
            console.error(error);
        }

    };

    const [dateError, setDateError] = React.useState(false);
    const [dateErrorMessage, setDateErrorMessage] = React.useState('');

    return (
        <div className="auth-container">
            <Paper>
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
                        disabled={!enableD} // Botón deshabilitado si el formulario no es válido
                    >
                        Crear Proceso
                    </Button>
                </Box>
            </Paper>
        </div>
    );
}

export default AddProcessPage;