import React, { useState, useEffect } from "react";
import { TextField, Box, Typography, Button, FormControl, IconButton } from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import Grid from "@mui/material/Grid2";
import IndicatorInstanceService from "../../service/instances/IndicatorInstanceService";
import InputAdornment from '@mui/material/InputAdornment';
import Autocomplete from '@mui/material/Autocomplete';

function IndInstance({ handleCloseModal, selectedIndGroup }) {
  const [indData, setIndData] = useState({});
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrorMessage, setFieldErrorMessage] = useState(false);
  const [selectedIndicator, setSelectedIndicator] = useState(null); // Nuevo estado para el indicador seleccionado
  const [enableF, setEnableF] = useState(false);

  useEffect(() => {
    const initialData = {};
    selectedIndGroup.indicators.forEach(indicator => {
      initialData[indicator.id] = indicator.field;
    });
    setIndData(initialData);
  }, [selectedIndGroup]);

  // Manejo para booleanos
  const handleBooleanInputChange = (e, value, id) => {
    setIndData((prevIndData) => ({
      ...prevIndData,
      [id]: value ?? "", // Asegura que el valor siempre sea una cadena
    }));
  };
  // Manejo para numérico y porcentaje
  const handleNumericOrPercentageInputChange = (e, id) => {
    let inputValue = e.target.value.replace(/[^0-9]/g, ""); // Permite solo números
    /*if (selectedIndicator.type === 'Porcentaje' && Number(inputValue) > 100) {
      inputValue = "100"; // Limita el valor al 100%
    }*/
    setIndData((prevIndData) => ({
      ...prevIndData,
      [id]: inputValue,
    }));
  };
  // Manejo para texto plano
  const handlePlainTextInputChange = (e, id) => {
    setIndData((prevIndData) => ({
      ...prevIndData,
      [id]: e.target.value,
    }));
  };

  // Función para manejar el clic en el botón de información
  const handleInfoClick = (indicator) => {
    setSelectedIndicator(indicator);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(indData);
    return;
    try {
      const token = localStorage.getItem('token');
      const res = await IndicatorInstanceService.updateIndicator(selectedIndGroup.id, indData, token);
      if (res.error) {
        setErrorMessage(res.error);
      } else {
        setErrorMessage('');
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
        sx={{ fontSize: "clamp(1rem, 5vw, 1.5rem)", marginBottom: 2 }}
      >
        {`${selectedIndGroup.coding} - ${selectedIndGroup.indicator_group_name}`}
      </Typography>
      <Typography
        component="h2"
        variant="h6"
        textAlign="center"
        sx={{ fontSize: "clamp(1rem, 5vw, 1.5rem)", marginBottom: 4 }}
      >
        {`Proveedor de Datos: ${selectedIndGroup.origin}`}
      </Typography>

      <Grid container spacing={0} columns={16}> {/* Espaciado ajustado para columnas */}
        {/* Columna izquierda: Formulario */}
        <Grid item xs={6} sx={{ borderRight: "1px solid #ddd", padding: 2, boxSizing: "border-box" }} size={8}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {selectedIndGroup.indicators.map((indicator) => (

              <FormControl key={indicator.id}>
                {indicator.type === 'Booleano' ? (
                  <Box sx={{ display: "flex", alignItems: "center", position: "relative" }}>
                    <Autocomplete
                      options={['Sí-Verdadero', 'No-Falso']}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          error={fieldErrorMessage}
                          helperText={fieldErrorMessage}
                          required
                          id={`field-${indicator.id}`}
                          name={`field-${indicator.id}`}
                          label={`${indicator.indicator_name} (${indicator.coding})`}
                          color={fieldErrorMessage ? 'error' : 'primary'}
                          fullWidth
                        />
                      )}
                      value={indData[indicator.id] || ""}
                      onChange={(e, value) => handleBooleanInputChange(e, value, indicator.id)}
                      sx={{ flex: 1 }} // Ocupa el espacio restante
                    />
                    <IconButton
                      onClick={() => handleInfoClick(indicator)} // Actualizado para pasar el indicador
                      sx={{ marginLeft: 1 }}
                    >
                      <InfoIcon color="primary" />
                    </IconButton>
                  </Box>
                ) : indicator.type === 'Porcentaje' || indicator.type === 'Numérico' ? (
                  <Box sx={{ display: "flex", alignItems: "center", position: "relative" }}>
                    <TextField
                      error={fieldErrorMessage}
                      helperText={fieldErrorMessage}
                      required
                      fullWidth
                      id={`field-${indicator.id}`}
                      name={`field-${indicator.id}`}
                      label={`${indicator.indicator_name} (${indicator.coding})`}
                      variant="outlined"
                      color={fieldErrorMessage ? "error" : "primary"}
                      value={indData[indicator.id] || ""}
                      onChange={(e) => handleNumericOrPercentageInputChange(e, indicator.id)}
                      slotProps={{
                        input: indicator.type === 'Porcentaje'
                          ? { endAdornment: <InputAdornment position="end">%</InputAdornment> }
                          : undefined,
                        htmlInput: {
                          maxLength: indicator.type === 'Porcentaje' ? 3 : undefined,
                          pattern: '[0-9]*'      // Solo permite números
                        }
                      }}
                    />
                    <IconButton
                      onClick={() => handleInfoClick(indicator)} // Actualizado para pasar el indicador
                      sx={{ marginLeft: 1 }}
                    >
                      <InfoIcon color="primary" />
                    </IconButton>
                  </Box>
                ) : (
                  <Box sx={{ display: "flex" }}>
                    <TextField
                      error={fieldErrorMessage}
                      helperText={fieldErrorMessage}
                      required
                      fullWidth
                      id={`field-${indicator.id}`}
                      name={`field-${indicator.id}`}
                      label={`${indicator.indicator_name} (${indicator.coding})`}
                      variant="outlined"
                      color={fieldErrorMessage ? "error" : "primary"}
                      value={indData[indicator.id] || ""}
                      onChange={(e) => handlePlainTextInputChange(e, indicator.id)}
                    />
                    <IconButton
                      onClick={() => handleInfoClick(indicator)} // Actualizado para pasar el indicador
                      sx={{ marginLeft: 1 }}
                    >
                      <InfoIcon color="primary" />
                    </IconButton>
                  </Box>
                )}
              </FormControl>
            ))}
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
          {selectedIndicator ? (
            <Box>
              <Typography variant="body1"><strong>Nombre:</strong> {selectedIndicator.indicator_name}</Typography>
              <Typography variant="body1"><strong>Código:</strong> {selectedIndicator.coding}</Typography>
              <Typography variant="body1"><strong>Forma de cálculo:</strong> {selectedIndicator.calc_method}</Typography>
              <Typography variant="body1"><strong>Periodicidad:</strong> {selectedIndicator.period}</Typography>
              <Typography variant="body1"><strong>Tipo:</strong> {selectedIndicator.type}</Typography>
              <Typography variant="body1"><strong>Estándar:</strong> {selectedIndicator.standard}</Typography>
              <Typography variant="body1"><strong>Grupo:</strong> {selectedIndGroup.indicator_group_name}</Typography>
              <Typography variant="body1"><strong>Fuente:</strong> {selectedIndGroup.origin}</Typography>
              <Typography><strong>Historial:</strong> {"NADA POR AHORA"}</Typography>
            </Box>
          ) : (
            <Typography variant="body1">Seleccione un indicador para ver sus detalles</Typography>
          )}
        </Grid>
      </Grid>

      {/* Botón fuera de las columnas */}
      <Box sx={{ textAlign: "center", marginTop: 4 }}>
        <Button
          fullWidth
          type="submit"
          variant="contained"
          onClick={handleSubmit}
          //disabled={!enableF}
        >
          Añadir Indicador
        </Button>
      </Box>
    </Box>
  );
}

export default IndInstance;