// src/components/unitpage/AddUnitPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UserService from '../service/UserService';
import UnitService from '../service/UnitService';

// imports for styled components
import { TextField, Autocomplete, Box, Typography, Button, CssBaseline, FormControl } from '@mui/material';
import { useDatabase } from '../../context/DatabaseContext';
import Card from '../common/ResponsiveCard';
import FormContainer from '../common/FormContainer';



const initialData = {
    unit_name: '',
    user: null,
    userList: []
}

function AddUserPage() {
    const navigate = useNavigate();
    const { databaseName } = useDatabase();
    const [users, setUsers] = useState([]);
    const [unitData, setUnitData] = useState(initialData);

    const [unitNameUpdated, setUnitNameUpdated] = useState(false);
    const [userUpdated, setUserUpdated] = useState(false);

    const handleInputChangeName = (e) => {
        if (e.target.value !== unitData.unit_name) {
            setUnitNameUpdated(true);
            setUnitData((prevUnitData) => ({ ...prevUnitData, unit_name: e.target.value }));
        }
    };
    const handleResponsibleChange = (_event, newValue) => {
        if (newValue !== unitData.user) {
            setUserUpdated(true);
            setUnitData((prevUnitData) => ({ ...prevUnitData, user: newValue }));
        }
    };
    const handleAuthorizedUsersChange = (_event, newValue) => {
        setUnitData((prevUnitData) => ({ ...prevUnitData, userList: newValue }));
    };

    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem('token'); // Retrieve the token from localStorage
            
            const response = await UserService.getAllUsers(databaseName, token);
            setUsers(response.userList); // Assuming the list of users is under the key 'userList'
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    useEffect(() => {
        if (unitNameUpdated) 
            validateFormName();
    }, [unitData.unit_name, unitNameUpdated]);
    useEffect(() => {
        if (userUpdated) 
            validateFormUser();
    }, [unitData.user, userUpdated]);


    const validateFormName = () => {
        let errorText = '';
        if (!unitData.unit_name.trim()) {
            errorText += 'Es obligatorio indicar un nombre.';
        }
        setNameErrorMessage(errorText)
        setEnableN(!errorText); // Habilita el botón si no hay mensajes de error
    };
    const validateFormUser = () => {
        let errorText = '';
        if (!unitData.user) {
            errorText += 'Es obligatorio indicar un Responsable.';
        }
        setUserErrorMessage(errorText)
        setEnableU(!errorText); // Habilita el botón si no hay mensajes de error
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            
            const res = await UnitService.addUnit(databaseName, unitData, token);
            if (res.error) {
                setErrorMessage(res.error);
            } else {
                setErrorMessage('');
                // Clear the form fields after successful registration
                setUnitData({
                    unit_name: '',
                    responsible: {},
                    userList: []
                });
                navigate('/admin/unit-management');
            }

        } catch (error) {
            setErrorMessage('Error al registrar la Unidad');
            console.error(error);
        }
    };

    const [errorMessage, setErrorMessage] = useState('');

    const [enableN, setEnableN] = useState(false);
    const [enableU, setEnableU] = useState(false);

    const [nameErrorMessage, setNameErrorMessage] = React.useState('');
    const [userErrorMessage, setUserErrorMessage] = React.useState('');

    return (
        <div className="auth-container">
            <CssBaseline enableColorScheme />
            <FormContainer direction="column" justifyContent="space-between">
                <Card variant="outlined">
                    <Typography
                        component="h1"
                        variant="h4"
                        textAlign="center"
                        sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
                    >
                        Añadir Unidad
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
                                error={nameErrorMessage}
                                helperText={nameErrorMessage}
                                required
                                fullWidth
                                id="name"
                                name="name"
                                label="Nombre de la Unidad"
                                variant="outlined"
                                color={nameErrorMessage ? 'error' : 'primary'}

                                value={unitData.unit_name}
                                onChange={handleInputChangeName}
                            />
                        </FormControl>
                        <FormControl>
                            <Autocomplete
                                options={users || []}
                                getOptionLabel={(option) => option.username || 'Vacio'}
                                renderInput={(params) => <TextField
                                    error={userErrorMessage}
                                    helperText={userErrorMessage}
                                    required
                                    {...params}
                                    id="user"
                                    name="user"
                                    label="Responsable de la Unidad"
                                    color={userErrorMessage ? 'error' : 'primary'} />}
                                fullWidth

                                value={unitData.user}
                                onChange={handleResponsibleChange}
                            />
                        </FormControl>
                        <FormControl>
                            <Autocomplete
                                multiple
                                disableCloseOnSelect
                                filterSelectedOptions
                                options={users ? users.filter((user) => user.id !== unitData.user?.id) : []}
                                getOptionLabel={(option) => option.username || 'Vacio'}

                                renderInput={(params) => <TextField
                                    {...params}
                                    id="list"
                                    name="list"
                                    label="Personas autorizadas" />}
                                fullWidth

                                value={unitData.userList}
                                onChange={handleAuthorizedUsersChange}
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
                            disabled={!enableN || !enableU} // Botón deshabilitado si el formulario no es válido
                        >
                            Añadir Unidad
                        </Button>
                    </Box>
                </Card>
            </FormContainer>
        </div>
    );
}

export default AddUserPage;
