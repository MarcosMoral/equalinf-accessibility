// src/components/attributepage/AddAttribPage.jsx
import * as React from 'react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AttributeService from '../service/AttributeService';
import PossibleValueService from '../service/PossibleValueService';

// imports for styled components
import { TextField, Autocomplete, Box, Typography, Button, CssBaseline, Stack, FormControl, FormHelperText } from '@mui/material';
import MuiCard from '@mui/material/Card';
import { styled } from '@mui/material/styles';

// imports for icons
import { IconButton } from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteForeverOutlinedIcon from '@mui/icons-material/DeleteForeverOutlined';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Close';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

// imports for Tooltip
import Tooltip from '@mui/material/Tooltip';

import { useDatabase } from '../../context/DatabaseContext';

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
    coding: '',
    description: '',
    position: ''
}

function AddAttribPage() {
    const navigate = useNavigate();

    const { databaseName } = useDatabase();

    const [positionOptions, setPositionOptions] = useState([]);
    const [attrib, setAttrib] = useState(null);
    const [position, setPosition] = useState('');
    const [attribData, setAttribData] = useState(initialData);

    const [noValuesDisabled, setNoValuesDisabled] = useState(false);
    const [possibleValues, setPossibleValues] = useState([]);
    const [valueAux, setValueAux] = useState('');

    const [fieldUpdated, setFieldUpdated] = useState({
        coding: false,
        description: false,
        position: false
    });

    // Manejar cambios en los campos del formulario
    const handleInputChange = (e) => {
        const { id, value } = e.target;
        if (value !== attribData[id]) {
            setFieldUpdated((prevState) => ({ ...prevState, [id]: true, }));
            setAttribData((prevAttribData) => ({ ...prevAttribData, [id]: value }));
        }
    };
    const handleCodingChange = (e) => {
        const value = e.target.value.toUpperCase().replace(/[^A-Z-]/g, '');
        if (value !== attribData.coding) {
            setFieldUpdated((prevState) => ({ ...prevState, coding: true, }));
            setAttribData((prevAttribData) => ({ ...prevAttribData, coding: value, }));
        }
    };
    const handlePositionChange = (_event, newValue) => {
        if (newValue !== position) {
            setFieldUpdated((prevState) => ({ ...prevState, position: true }));
            setPosition(newValue);
            let selectedAttrib;
            if (newValue === 'Al principio de la lista') {
                selectedAttrib = 1;
            } else if (newValue === null) {
                selectedAttrib = '';
                setPosition('');
            }
            else {
                selectedAttrib = attrib.find(attr => attr.coding === newValue).position + 1;
            }
            setAttribData((prevAttribData) => ({
                ...prevAttribData,
                position: selectedAttrib
            }));
        }
    };

    const fetchPosition = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await AttributeService.getAllAttributes(databaseName, token);
            setAttrib(response.attributeList || []);
            if (response.attributeList && Array.isArray(response.attributeList)) {
                setPositionOptions(['Al principio de la lista', ...response.attributeList.map(item => item.coding)]);
            }
            else {
                setPositionOptions(['Al principio de la lista']);
            }
        } catch (error) {
            console.error('Error fetching unit:', error);
        }
    };

    useEffect(() => {
        fetchPosition();
    }, []);

    useEffect(() => {
        if (fieldUpdated.coding)
            validateFormCoding();
    }, [attribData.coding, fieldUpdated.coding]);
    useEffect(() => {
        if (fieldUpdated.description)
            validateFormDescription();
    }, [attribData.description, fieldUpdated.description]);
    useEffect(() => {
        if (fieldUpdated.position)
            validateFormPosition();
    }, [position, fieldUpdated.position]);

    const validateFormCoding = () => {
        let errorText = '';
        if (!attribData.coding.trim()) {
            errorText += 'Es obligatorio indicar un codigo.';
        }
        setCodingErrorMessage(errorText)
        setEnableC(!errorText);
    };
    const validateFormDescription = () => {
        let errorText = '';
        if (!attribData.description.trim()) {
            errorText += 'Es obligatorio indicar una descripción.';
        }
        setDescriptionErrorMessage(errorText)
        setEnableD(!errorText);
    };
    const validateFormPosition = () => {
        let errorText = '';
        if (!position.trim()) {
            errorText += 'Es obligatorio indicar una posición en la lista para el atributo.';
        }
        setPositionErrorMessage(errorText)
        setEnableP(!errorText);
    };

    const verifyValue = async () => {
        const existingValue = possibleValues.find((val) => val.value === valueAux);
        if (existingValue) {
            setValuesErrorMessage('El valor ya existe.');
        } else {
            setValuesErrorMessage('');
            setPossibleValues((prev) => [...prev, { value: valueAux, attribute: null }]);
            setValueAux('');
            setNoValuesDisabled(true);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const updatedAttributes = attrib.map(attr => {
                if (attr.position >= attribData.position) {
                    return { ...attr, position: attr.position + 1 };
                }
                return attr;
            });
            try {
                await AttributeService.updateAll(databaseName, updatedAttributes, token);
            } catch (error) {
                setErrorMessage('Error updating attribute positions');
            }

            const res = await AttributeService.addAttribute(databaseName, attribData, token);
            if (res.error) {
                setErrorMessage(res.error);
            } else {
                setErrorMessage('');
                for (const possibleValue of possibleValues) {
                    const valueData = {
                        ...possibleValue,
                        attribute: res.attribute
                    };
                    try {
                        await PossibleValueService.addPossibleValue(databaseName, valueData, token);
                    } catch (error) {
                        console.error('Error al añadir Valor:', error);
                        setErrorMessage('Error al añadir el Valor');
                    }
                }
                setAttribData(initialData);
                navigate('/admin/attrib-management');
            }
        } catch (error) {
            setErrorMessage('Error al crear un atributo');
            console.error(error);
        }
    };

    const [positionErrorMessage, setPositionErrorMessage] = React.useState('');
    const [codingErrorMessage, setCodingErrorMessage] = React.useState('');
    const [valuesErrorMessage, setValuesErrorMessage] = React.useState('');
    const [descriptionErrorMessage, setDescriptionErrorMessage] = React.useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const [enableC, setEnableC] = useState(false);
    const [enableD, setEnableD] = useState(false);
    const [enableP, setEnableP] = useState(false);

    const [editIndex, setEditIndex] = useState(null);
    const [editValue, setEditValue] = useState({ value: '', attribute: null });

    const handleEditClick = (index) => {
        setEditIndex(index);
        setEditValue(possibleValues[index]);
    };

    const handleSaveClick = () => {
        if (!editValue.value.trim()) {
            setValuesErrorMessage('El valor no puede estar vacío.');
            return;
        }
        if (possibleValues.find((val) => val.value === editValue.value)) {
            setValuesErrorMessage('El valor ya existe.');
        } else {
            setValuesErrorMessage('');
            const updatedValues = [...possibleValues];
            updatedValues[editIndex] = editValue;
            setPossibleValues(updatedValues);
            setEditIndex(null);
            setEditValue({ value: '', attribute: null });
        }
    };

    const handleCancelClick = () => {
        setEditIndex(null);
        setEditValue({ value: '', attribute: null });
    };

    const deleteValue = async (value) => {
        const confirmDelete = window.confirm('¿Seguro que quieres borrar el atributo?');
        if (confirmDelete) {
            const updatedValues = possibleValues.filter(val => val !== value);
            setPossibleValues(updatedValues);
            if (updatedValues.length === 0) {
                setNoValuesDisabled(false);
                setValuesErrorMessage('Es obligatorio indicar al menos un valor posible.')
            }
        }
    };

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
                        Añadir un atributo al SAIC {localStorage.getItem('databaseName').match(/(\d{4}_\d{4})$/)[0] || ''}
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
                            <Tooltip
                                title="Formato: XX o XX-XX"
                                placement="bottom-start"
                                slotProps={{
                                    popper: {
                                        modifiers: [
                                            {
                                                name: 'offset',
                                                options: {
                                                    offset: [0, -12],
                                                },
                                            },
                                        ],
                                    },
                                }}
                            >
                                <TextField
                                    error={codingErrorMessage}
                                    helperText={codingErrorMessage}
                                    required
                                    fullWidth
                                    id="coding"
                                    name="coding"
                                    label="Codigo del Atributo"
                                    variant="outlined"
                                    color={codingErrorMessage ? 'error' : 'primary'}
                                    value={attribData.coding}
                                    onChange={handleCodingChange}
                                    slotProps={{
                                        htmlInput: {
                                            maxLength: 5,
                                        },
                                    }}
                                />
                            </Tooltip>
                        </FormControl>
                        <FormControl>
                            <TextField
                                error={descriptionErrorMessage}
                                helperText={descriptionErrorMessage}
                                required
                                fullWidth
                                id="description"
                                name="description"
                                label="Descripción del Atributo"
                                variant="outlined"
                                color={descriptionErrorMessage ? 'error' : 'primary'}
                                multiline
                                rows={4}
                                value={attribData.description}
                                onChange={handleInputChange}
                            />
                        </FormControl>

                        <Box display="flex" alignItems="center" height="100%">
                            <Typography
                                variant="body1"
                                style={{ color: 'red', marginRight: '5px', display: 'flex', alignItems: 'center' }}
                            >
                                *
                            </Typography>
                            <Typography
                                variant="body1"
                                style={{ marginRight: '10px', display: 'flex', alignItems: 'center' }}
                            >
                                Valores posibles:
                            </Typography>
                            <Stack direction="row" spacing={2} alignItems="center">
                                <TextField
                                    error={valuesErrorMessage}
                                    required
                                    id="value"
                                    name="value"
                                    label="Valor"
                                    type="text"
                                    color={valuesErrorMessage ? 'error' : 'primary'}
                                    value={valueAux}
                                    onChange={(e) => setValueAux(e.target.value)}
                                    disabled={!enableC}
                                />
                                <Button
                                    variant="contained"
                                    onClick={verifyValue}
                                    disabled={!valueAux.trim()}
                                    endIcon={<CheckCircleOutlineIcon />}
                                >
                                    Añadir
                                </Button>
                            </Stack>
                        </Box>

                        {valuesErrorMessage && (
                            <Typography
                                style={{ marginTop: '8px', marginLeft: '14px' }}
                                variant="caption"
                                color="error"
                            >
                                {valuesErrorMessage}
                            </Typography>
                        )}

                        <Box>
                            {possibleValues.map((value, index) => (
                                <>
                                    {editIndex === index ? (
                                        <Box display="flex" alignItems="center" justifyContent="space-between" key={index} mb={1}>
                                            <Stack direction="row" spacing={2}>
                                                <TextField
                                                    value={editValue.value}
                                                    onChange={(e) => setEditValue({ value: e.target.value, attribute: null })}
                                                    size="small"
                                                />
                                                <IconButton onClick={handleSaveClick} color="primary">
                                                    <SaveIcon />
                                                </IconButton>
                                                <IconButton onClick={handleCancelClick} color="secondary">
                                                    <CancelIcon />
                                                </IconButton>
                                            </Stack>
                                            <Stack direction="row" spacing={2}>
                                                <IconButton
                                                    disabled
                                                    style={{ backgroundColor: '#d3d3d3', color: 'white', borderRadius: '50%' }}
                                                >
                                                    <EditOutlinedIcon />
                                                </IconButton>
                                                <IconButton
                                                    disabled
                                                    style={{ backgroundColor: '#d3d3d3', color: 'white', borderRadius: '50%' }}
                                                >
                                                    <DeleteForeverOutlinedIcon />
                                                </IconButton>
                                            </Stack>
                                        </Box>
                                    ) : (
                                        <Box display="flex" alignItems="center" justifyContent="space-between" key={index} mb={1}>
                                            <Stack direction="row" spacing={2}>
                                                <Typography
                                                    sx={{
                                                        whiteSpace: 'nowrap',
                                                        overflow: 'hidden',
                                                        textOverflow: 'ellipsis',
                                                        width: '400px'
                                                    }}
                                                    style={{ marginLeft: '14px', marginTop: '0.5px' }}
                                                    variant="body1"
                                                >
                                                    {value.value}
                                                </Typography>
                                            </Stack>
                                            <Stack direction="row" spacing={2}>
                                                <IconButton
                                                    onClick={() => handleEditClick(index)}
                                                    style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                                                >
                                                    <EditOutlinedIcon />
                                                </IconButton>
                                                <IconButton
                                                    onClick={() => deleteValue(value)}
                                                    style={{ backgroundColor: '#d32f2f', color: 'white', borderRadius: '50%' }}
                                                >
                                                    <DeleteForeverOutlinedIcon />
                                                </IconButton>
                                            </Stack>
                                        </Box>
                                    )}
                                </>
                            ))}
                        </Box>

                        <FormControl>
                            <Autocomplete
                                options={positionOptions}
                                renderInput={(params) => (
                                    <TextField
                                        error={positionErrorMessage}
                                        helperText={positionErrorMessage}
                                        required
                                        {...params}
                                        id="position"
                                        name="position"
                                        label="Posición en lista (después de)"
                                        color={positionErrorMessage ? 'error' : 'primary'}
                                    />
                                )}
                                fullWidth
                                value={position}
                                onChange={handlePositionChange}
                            />
                            < FormHelperText > Una vez creado el atributo no se puede alternar esta posición </FormHelperText>
                        </FormControl>

                        <FormControl>
                            {errorMessage && <Typography color="error">{errorMessage}</Typography>}
                        </FormControl>

                        <Button
                            position="submit"
                            fullWidth
                            variant="contained"
                            onClick={handleSubmit}
                            disabled={!enableC || !enableD || !enableP || !noValuesDisabled}
                        >
                            Añadir atributo
                        </Button>
                    </Box>
                </Card>
            </SignInContainer>
        </div>
    );
};

export default AddAttribPage;