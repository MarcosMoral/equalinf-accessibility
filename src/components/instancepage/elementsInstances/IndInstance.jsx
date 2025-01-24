import React, { useState, useEffect } from "react";
import { TextField, Box, Typography, Button, FormControl, IconButton } from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import Grid from "@mui/material/Grid2";

function IndInstance({ processName, processCoding, handleCloseModal }) {
  const [selectedField, setSelectedField] = useState(null);
  const [indData, setIndData] = useState({ field: "" });
  const [executionCount, setExecutionCount] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrorMessage, setFieldErrorMessage] = useState(false);
  const [infoData, setInfoData] = useState(null); // Estado para la columna informativa
  const [enableF, setEnableF] = useState(false);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setIndData((prevIndData) => ({ ...prevIndData, field: value }));
  };

  const handleInfoClick = () => {
    setInfoData({
      calculation: "Recuento",
      standard: ">0",
      frequency: "Una vez al año",
      source: "Responsable del centro",
      dataType: "Número entero",
      history: [8, 10, 5, 2, 8],
    });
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
    // Simular envío de datos
    handleCloseModal(true);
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
        {`(${processCoding}) ${processName}`}
      </Typography>

      <Grid container spacing={0} columns={16}> {/* Espaciado ajustado para columnas */}
        {/* Columna izquierda: Formulario */}
        <Grid item xs={6} sx={{ borderRight: "1px solid #ddd", padding: 2, boxSizing: "border-box" }} size={8}>
          <Box
            component="form"
            sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          >
            <FormControl sx={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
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
                onChange={handleInputChange}
              />
              <IconButton onClick={handleInfoClick} sx={{ marginLeft: 1 }}>
                <InfoIcon color="primary" />
              </IconButton>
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
              <Typography><strong>Forma de cálculo:</strong> {infoData.calculation}</Typography>
              <Typography><strong>Estándar:</strong> {infoData.standard}</Typography>
              <Typography><strong>Periodicidad:</strong> {infoData.frequency}</Typography>
              <Typography><strong>Fuente de datos:</strong> {infoData.source}</Typography>
              <Typography><strong>Tipo de dato:</strong> {infoData.dataType}</Typography>
              <Typography><strong>Historial:</strong> {infoData.history.join(", ")}</Typography>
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
