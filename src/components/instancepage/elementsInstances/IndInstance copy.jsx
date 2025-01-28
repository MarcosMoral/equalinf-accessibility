import React, { useState, useEffect } from "react";
import { TextField, Box, Typography, Button, FormControl, IconButton } from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import Grid from "@mui/material/Grid2";
import InputAdornment from '@mui/material/InputAdornment';
import Autocomplete from '@mui/material/Autocomplete';

import IndicatorInstanceService from "../../service/instances/IndicatorInstanceService";

function IndInstance({ handleCloseModal, selectedInd }) {
  const [selectedField, setSelectedField] = useState(null);
  const [indData, setIndData] = useState({ field: "" });
  const [executionCount, setExecutionCount] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrorMessage, setFieldErrorMessage] = useState(false);
  const [infoData, setInfoData] = useState(false); // Estado para la columna informativa
  const [enableF, setEnableF] = useState(false);

  /*const handleInputChange = (e, value) => {
    // `value` es para Autocomplete; `e.target.value` es para TextField
    const inputValue = value ?? e.target.value;
    setIndData((prevIndData) => ({
      ...prevIndData,
      field: inputValue !== null && inputValue !== undefined ? String(inputValue) : "",
    }));
  };*/
  // Manejo para booleanos
  const handleBooleanInputChange = (e, value) => {
    setIndData((prevIndData) => ({
      ...prevIndData,
      field: value ?? "", // Asegura que el valor siempre sea una cadena
    }));
  };
  // Manejo para numérico y porcentaje
  const handleNumericOrPercentageInputChange = (e) => {
    let inputValue = e.target.value.replace(/[^0-9]/g, ""); // Permite solo números
    if (selectedInd.type === 'Porcentaje' && Number(inputValue) > 100) {
      inputValue = "100"; // Limita el valor al 100%
    }
    setIndData((prevIndData) => ({
      ...prevIndData,
      field: inputValue,
    }));
  };
  // Manejo para texto plano
  const handlePlainTextInputChange = (e) => {
    setIndData((prevIndData) => ({
      ...prevIndData,
      field: e.target.value, // Permite cualquier texto
    }));
  };

  useEffect(() => {
    if (executionCount < 2) {
      setExecutionCount((prevCount) => prevCount + 1);
      return;
    }
    validateForm();
  }, [indData.field]);

  const validateForm = () => {
    let errorText = "";
    if (!indData.field.trim()) {
      errorText += "Es obligatorio indicar un valor.";
    }
    setFieldErrorMessage(errorText);
    setEnableF(!errorText);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(indData);
    //return;
    try {
      const token = localStorage.getItem('token');
      const res = await IndicatorInstanceService.updateIndicator(selectedInd.id, indData, token);
      console.log(res);
      if (res.error) {
        setErrorMessage(res.error);
      } else {
        setErrorMessage('');
        // Clear the form fields after successful registration
        handleCloseModal(true);
      }
    } catch (error) {
      setErrorMessage('Error al registrar la Unidad');
      console.error(error);
    }
  };

  return (
    <Box sx={{ padding: 2 }}>
      {/* Título principal */}
      <Typography
        component="h1"
        variant="h4"
        textAlign="center"
        sx={{ fontSize: "clamp(2rem, 10vw, 2.15rem)", marginBottom: 2 }}
      >
        Rellenar Indicador
      </Typography>
      <Typography
        component="h2"
        variant="h6"
        textAlign="center"
        sx={{ fontSize: "clamp(1rem, 5vw, 1.5rem)", marginBottom: 4 }}
      >
        {`${selectedInd.coding} - ${selectedInd.indicator_name}`}
      </Typography>

      <Grid container spacing={0} columns={16}> {/* Espaciado ajustado para columnas */}
        {/* Columna izquierda: Formulario */}
        <Grid item xs={6} sx={{ borderRight: "1px solid #ddd", padding: 2, boxSizing: "border-box" }} size={8}>
          <Box
            component="form"
            sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          >
            <FormControl>
              {selectedInd.type === 'Booleano' ? (
                <Box sx={{ display: "flex", alignItems: "center", position: "relative" }}>
                  <Autocomplete
                    options={['Sí-Verdadero', 'No-Falso']}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        error={fieldErrorMessage}
                        helperText={fieldErrorMessage}
                        required
                        id="field"
                        name="field"
                        label="Valor del indicador"
                        color={fieldErrorMessage ? 'error' : 'primary'}
                        fullWidth
                      />
                    )}
                    value={indData.field}
                    onChange={(e, value) => handleBooleanInputChange(e, value)}
                    sx={{ flex: 1 }} // Ocupa el espacio restante
                  />
                  <IconButton
                    onClick={() => setInfoData(true)}
                    sx={{ marginLeft: 1, zIndex: 1 }}
                  >
                    <InfoIcon color="primary" />
                  </IconButton>
                </Box>
              ) : selectedInd.type === 'Porcentaje' || selectedInd.type === 'Numérico' ? (
                <Box sx={{ display: "flex", alignItems: "center", position: "relative" }}>
                  <TextField
                    error={fieldErrorMessage}
                    helperText={fieldErrorMessage}
                    required
                    fullWidth
                    id="field"
                    name="field"
                    label={`Valor del indicador${selectedInd.type === 'Porcentaje' ? ' (%)' : ''}`}
                    variant="outlined"
                    color={fieldErrorMessage ? "error" : "primary"}
                    value={indData.field}
                    onChange={handleNumericOrPercentageInputChange}
                    slotProps={{
                      input: selectedInd.type === 'Porcentaje'
                        ? { endAdornment: <InputAdornment position="end">%</InputAdornment> }
                        : undefined,
                      htmlInput: {
                        maxLength: selectedInd.type === 'Porcentaje' ? 3 : undefined,
                        pattern: '[0-9]*'      // Solo permite números
                      }
                    }}
                  />
                  <IconButton
                    onClick={() => setInfoData(true)}
                    sx={{ marginLeft: 1 }}
                  >
                    <InfoIcon color="primary" />
                  </IconButton>
                </Box>
              ) : (
                <Box sx={{ display: "flex", alignItems: "center", position: "relative" }}>
                  <TextField
                    error={fieldErrorMessage}
                    helperText={fieldErrorMessage}
                    required
                    fullWidth
                    id="field"
                    name="field"
                    label="Valor del indicador"
                    variant="outlined"
                    color={fieldErrorMessage ? "error" : "primary"}
                    value={indData.field}
                    onChange={handlePlainTextInputChange}
                  />
                  <IconButton
                    onClick={() => setInfoData(true)}
                    sx={{ marginLeft: 1 }}
                  >
                    <InfoIcon color="primary" />
                  </IconButton>
                </Box>
              )}
            </FormControl>

          </Box>
        </Grid>

        {/* Columna derecha: Información */}
        <Grid item xs={6} sx={{ padding: 2, boxSizing: "border-box" }} size={8}>
          <Typography
            component="h2"
            variant="h5"
            textAlign="center"
            sx={{ marginBottom: 2 }}
          >
            Información del Indicador
          </Typography>
          {infoData ? (
            <Box>
              <Typography variant="body1"><strong>Grupo de Indicadores:</strong> {selectedInd.indicatorGroup.indicator_group_name}</Typography>
              <Typography variant="body1"><strong>Forma de cálculo:</strong> {selectedInd.calc_method}</Typography>
              <Typography variant="body1"><strong>Estándar:</strong> {selectedInd.standard}</Typography>
              <Typography variant="body1"><strong>Período:</strong> {selectedInd.period}</Typography>
              <Typography variant="body1"><strong>Fuente de datos:</strong> {selectedInd.indicatorGroup.origin.origin_name}</Typography>
              <Typography variant="body1"><strong>Tipo:</strong> {selectedInd.type}</Typography>
              <Typography><strong>Historial:</strong> {"NADA POR AHORA"}</Typography>
            </Box>
          ) : (
            <Typography>Presione el icono de información para ver los detalles.</Typography>
          )}
        </Grid>
      </Grid>

      {/* Botón fuera de las columnas */}
      <Box sx={{ textAlign: "center", marginTop: 4 }}>
        <Button
          type="submit"
          variant="contained"
          onClick={handleSubmit}
          disabled={!enableF}
        >
          Añadir Indicador
        </Button>
      </Box>
    </Box>
  );
}

export default IndInstance;
