import * as React from 'react';
import { useState, useEffect } from 'react';
import IndicatorInstanceService from '../../service/instances/IndicatorInstanceService';

// imports for styled components
import { TextField, Box, Typography, Button, FormControl } from '@mui/material';
import Grid from '@mui/material/Grid2';


function IndInstance({ processName, processCoding, handleCloseModal }) {
  const [selectedField, setSelectedField] = useState(null);

  const [indData, setIndData] = useState({ field: '' });
  const [executionCount, setExecutionCount] = useState(0); // Inicializamos el contador

  const [errorMessage, setErrorMessage] = useState('');
  const [fieldErrorMessage, setFieldErrorMessage] = useState(false);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setIndData((prevIndData) => ({ ...prevIndData, field: value }));
  };

  useEffect(() => {
    if (executionCount < 2) { setExecutionCount(prevCount => prevCount + 1); return; }
    validateForm();
  }, [indData.field]);
  const validateForm = () => {
    let errorText = '';
    if (!indData.field.trim()) {
      errorText += 'Es obligatorio indicar un valor.';
    }
    setFieldErrorMessage(errorText)
    setEnableF(!errorText); // Habilita el botón si no hay mensajes de error
  };
  const [enableF, setEnableF] = useState(false);

  const handleSubmit = async (e) => {
    /*e.preventDefault();
    try {
      await IndicatorInstanceService.updateIndicator(indicatorInstanceId, indData, token);
    } catch (error) {
      console.error('Error al rellenar el indicador:', error);
      setErrorMessage('Error al rellenar el indicador');
    }
    handleCloseModal(true);
    */
  };

  return (
    <Grid container spacing={2}>
      <Typography
        component="h1"
        variant="h4"
        textAlign="center"
        sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}

      >
        Rellenar Indicador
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
            error={fieldErrorMessage}
            helperText={fieldErrorMessage}
            required
            fullWidth
            id="field"
            name="field"
            label="Valor del indicador"
            variant="outlined"
            color={fieldErrorMessage ? 'error' : 'primary'}

            value={indData.field}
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
          disabled={!enableF} // Botón deshabilitado si los campos requeridos no son válidos
        >
          Añadir Indicador
        </Button>
      </Box>
    </Grid>
  );
};

export default IndInstance;
