// src/components/attributepage/UpdateAttrib.jsx
import * as React from 'react';
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AttributeService from '../service/AttributeService';
import PossibleValueService from '../service/PossibleValueService';
import DocumentInstanceService from '../service/instances/DocumentInstanceService';
import EvidenceInstanceService from '../service/instances/EvidenceInstanceService';
import IndicatorInstanceService from '../service/instances/IndicatorInstanceService';

// imports for styled components
import { TextField, Box, Typography, Button, CssBaseline, Stack, FormControl } from '@mui/material';
import MuiCard from '@mui/material/Card';
import { styled } from '@mui/material/styles';

// imports for icons
import { IconButton } from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteForeverOutlinedIcon from '@mui/icons-material/DeleteForeverOutlined';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Close';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

import ConfirmPopUp from './ConfirmPopUp';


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

function UpdateAttrib() {
    const navigate = useNavigate();

    const { attributeId } = useParams();
    const [attribData, setAttribData] = useState(initialData);
    const [executionCount, setExecutionCount] = useState(0);
    const [possibleValues, setPossibleValues] = useState([]);
    const [newPossibleValues, setNewPossibleValues] = useState([]);
    const [valueAux, setValueAux] = useState('');
    const [noValuesDisabled, setNoValuesDisabled] = useState(true);
    const [dbstate, setDbstate] = useState(''); // Estado de la base de datos
    const [attribute, setAttribute] = useState('');

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setAttribData((prevAttribData) => ({ ...prevAttribData, [id]: value }));
    };

    const fetchAttribDataById = async (attributeId) => {
        try {
            setDbstate(localStorage.getItem('state'));
            const token = localStorage.getItem('token');
            const databaseName = localStorage.getItem('databaseName');
            const response = await AttributeService.getAttributeById(databaseName, attributeId, token);

            setAttribute(response.attribute);
            const { coding, description, position } = response.attribute;
            setAttribData({ coding, description, position });

            try {
                const responseV = await PossibleValueService.getAllPossibleValues(databaseName, token);
                setPossibleValues(responseV.possibleValueList.filter((val) => val.attribute.id === response.attribute.id));
            } catch (error) {
                console.error('Error fetching possible values:', error);
            }

        } catch (error) {
            console.error('Error fetching attributeData:', error);
        }
    };

    useEffect(() => {
        fetchAttribDataById(attributeId);
    }, [attributeId]);

    useEffect(() => {
        if (executionCount < 2) { setExecutionCount(prevCount => prevCount + 1); return; }
        validateFormDescription();
    }, [attribData.description]);

    const validateFormDescription = () => {
        let errorText = '';
        if (!attribData.description.trim()) {
            errorText += 'Es obligatorio indicar una descripción.';
        }
        setDescriptionErrorMessage(errorText)
        setEnableD(!errorText);
    };

    const verifyValue = async () => {
        const existingValue = possibleValues.find((val) => val.value === valueAux) || newPossibleValues.find((val) => val.value === valueAux);
        if (existingValue) {
            setValuesErrorMessage('El valor ya existe.');
        } else {
            setValuesErrorMessage('');
            setNewPossibleValues((prev) => [...prev, { value: valueAux, attribute: null }]);
            setValueAux('');
            setNoValuesDisabled(true);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const databaseName = localStorage.getItem('databaseName');
            const res = await AttributeService.updateAttribute(databaseName, attributeId, attribData, token);
            if (res.error) {
                setErrorMessage(res.error);
            } else {
                setErrorMessage('');
                for (const possibleValue of newPossibleValues) {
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

    const handleSubmitNewValues = async () => {
        try {
            const token = localStorage.getItem('token');
            const databaseName = localStorage.getItem('databaseName');
            for (const possibleValue of newPossibleValues) {
                possibleValue.attribute = attribute;
                try {
                    await PossibleValueService.addPossibleValue(databaseName, possibleValue, token);
                } catch (error) {
                    console.error('Error al añadir Valor:', error);
                    setErrorMessage('Error al añadir el Valor');
                }
            }
            await DocumentInstanceService.createDocumentInstancesForNewAttributeValues(databaseName, newPossibleValues, token);
            await EvidenceInstanceService.createEvidenceInstancesForNewAttributeValues(databaseName, newPossibleValues, token);
            await IndicatorInstanceService.createIndicatorInstancesForNewAttributeValues(databaseName, newPossibleValues, token);
            setAttribData(initialData);
            navigate('/admin/attrib-management');

        } catch (error) {
            setErrorMessage('Error al añadir nuevos valores');
            console.error(error);
        }
    };

    const [valuesErrorMessage, setValuesErrorMessage] = React.useState('');
    const [descriptionErrorMessage, setDescriptionErrorMessage] = React.useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const [enableD, setEnableD] = useState(false);

    const [editIndex, setEditIndex] = useState(null);
    const [newEditIndex, setNewEditIndex] = useState(null);
    const [editValue, setEditValue] = useState({ value: '', attribute: null });

    const handleEditClick = (index, isNew) => {
        if (!isNew) {
            setEditValue(possibleValues[index]);
            setEditIndex(index);
            setNewEditIndex(null);
        } else {
            setEditValue(newPossibleValues[index]);
            setNewEditIndex(index);
            setEditIndex(null);
        }
    };

    const handleSaveClick = async (isNew) => {
        if (possibleValues.find((val) => val.value === editValue.value) || newPossibleValues.find((val) => val.value === editValue.value)) {
            setValuesErrorMessage('El valor ya existe.');
        } else {
            setValuesErrorMessage('');
            if (!isNew) {
                const updatedValues = [...possibleValues];
                updatedValues[editIndex].value = editValue.value;
                setPossibleValues(updatedValues);
                try {
                    const token = localStorage.getItem('token');
                    const databaseName = localStorage.getItem('databaseName');
                    await PossibleValueService.updatePossibleValue(databaseName, updatedValues[editIndex].id, updatedValues[editIndex], token);
                } catch (error) {
                    console.error('Error al actualizar valor:', error);
                    setErrorMessage('Error al actualizar valor');
                }
            } else {
                const updatedValues = [...newPossibleValues];
                updatedValues[newEditIndex] = editValue;
                setNewPossibleValues(updatedValues);
            }
            setEditIndex(null);
            setNewEditIndex(null);
            setEditValue({ value: '', attribute: null });
        }
    };

    const handleCancelClick = () => {
        setEditIndex(null);
        setNewEditIndex(null);
        setEditValue({ value: '', attribute: null });
    };

    const deleteValue = async (value, isNew) => {
        const confirmDelete = window.confirm('¿Seguro que quieres borrar el atributo?');
        if (confirmDelete) {
            let updatedValues = null;
            if (isNew) {
                updatedValues = newPossibleValues.filter(val => val !== value);
                setNewPossibleValues(updatedValues);
                if (updatedValues.length === 0 && possibleValues.length === 0) {
                    setNoValuesDisabled(false);
                    setValuesErrorMessage('Es obligatorio indicar al menos un valor posible.')
                }
            }
            else {
                try {
                    const token = localStorage.getItem('token');
                    const databaseName = localStorage.getItem('databaseName');
                    await PossibleValueService.deletePossibleValue(databaseName, value.id, token);
                } catch (error) {
                    console.error('Error al borrar valor:', error);
                    setErrorMessage('Error al borrar valor');
                }
                updatedValues = possibleValues.filter(val => val !== value);
                setPossibleValues(updatedValues);
                if (updatedValues.length === 0 && newPossibleValues.length === 0) {
                    setNoValuesDisabled(false);
                    setValuesErrorMessage('Es obligatorio indicar al menos un valor posible.')
                }
            }
        }
    };

    const [open, setOpen] = useState(false);
    const handleOpen = () => {
        setOpen(true);
    };
    const handleClose = () => {
        setOpen(false);
    };
    const handleConfirm = async () => {
        try {
            await handleSubmitNewValues();
        } catch (error) {
            console.error('Error añadiendo nuevos valores:', error);
        }

        setOpen(false); // Cerrar el diálogo después de confirmar
    };

    return (
        <div className="auth-container">
            <ConfirmPopUp open={open} handleClose={handleClose} handleConfirm={handleConfirm} />
            <CssBaseline enableColorScheme />
            <SignInContainer direction="column" justifyContent="space-between">
                <Card variant="outlined">
                    <Typography
                        component="h1"
                        variant="h4"
                        textAlign="center"
                        sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
                    >
                        {dbstate === 'En curso' ? 'Añadir nuevos valores' : 'Actualizar atributo'}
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
                                fullWidth
                                id="coding"
                                name="coding"
                                label="Codigo del Atributo"
                                variant="outlined"
                                color={'primary'}
                                helperText={'Una vez creado el atributo no se modifica el código, deberá borrar y crear de nuevo si desea que cambie.'}
                                value={attribData.coding}
                                disabled
                            />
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
                                disabled={dbstate === 'En curso'}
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
                                                <IconButton onClick={() => handleSaveClick(false)} color="primary">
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
                                                    onClick={() => handleEditClick(index, false)}
                                                    style={{ backgroundColor: dbstate === 'En curso' ? '#d3d3d3' : '#1976d2', color: dbstate === 'En curso' ? '#595959' : 'white', borderRadius: '50%' }}
                                                    disabled={dbstate === 'En curso'}
                                                >
                                                    <EditOutlinedIcon />
                                                </IconButton>
                                                <IconButton
                                                    onClick={() => deleteValue(value, false)}
                                                    style={{ backgroundColor: dbstate === 'En curso' ? '#d3d3d3' : '#d32f2f', color: dbstate === 'En curso' ? '#595959' : 'white', borderRadius: '50%' }}
                                                    disabled={dbstate === 'En curso'}
                                                >
                                                    <DeleteForeverOutlinedIcon />
                                                </IconButton>
                                            </Stack>
                                        </Box>
                                    )}
                                </>
                            ))}

                            {newPossibleValues.map((value, index) => (
                                <>
                                    {newEditIndex === index ? (
                                        <Box display="flex" alignItems="center" justifyContent="space-between" key={index} mb={1}>
                                            <Stack direction="row" spacing={2}>
                                                <TextField
                                                    value={editValue.value}
                                                    onChange={(e) => setEditValue({ value: e.target.value, attribute: null })}
                                                    size="small"
                                                />
                                                <IconButton onClick={() => handleSaveClick(true)} color="primary">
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
                                                    onClick={() => handleEditClick(index, true)}
                                                    style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                                                >
                                                    <EditOutlinedIcon />
                                                </IconButton>
                                                <IconButton
                                                    onClick={() => deleteValue(value, true)}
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

                            <TextField
                                id="position"
                                name="position"
                                label="Posición en lista"
                                helperText={'Una vez creado no se modifica la posición, deberá borrarlo y crear uno nuevo si desea cambiarlo.'}
                                color={'primary'}
                                value={attribData.position}
                                disabled
                            />

                        </FormControl>

                        <FormControl>
                            {errorMessage && <Typography color="error">{errorMessage}</Typography>}
                        </FormControl>

                        <span
                            title={(dbstate === 'En curso') && newPossibleValues.length === 0 ? 'Añade un nuevo valor en la parte superior para activar este botón' : ''}
                            style={{ width: '100%', display: 'block' }}
                        >
                            <Button
                                position="submit"
                                fullWidth
                                variant="contained"
                                onClick={(e) => (dbstate === 'En curso' ? handleOpen() : handleSubmit(e))}
                                disabled={!enableD || !noValuesDisabled || (dbstate === 'En curso') && newPossibleValues.length === 0}
                            >
                                {dbstate === 'En curso' ? 'Añadir nuevos valores' : 'Actualizar atributo'}
                            </Button>
                        </span>
                    </Box>
                </Card>
            </SignInContainer>
        </div>
    );
};

export default UpdateAttrib;