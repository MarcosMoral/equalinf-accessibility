import React, { useState } from "react";
import { Grid, TextField, Button, Typography, Slide, Box } from "@mui/material";
import IndInstance from "./IndInstance";

const IndInstance2 = () => {
  const [selectedField, setSelectedField] = useState(null); // Campo seleccionado
  const [panelOpen, setPanelOpen] = useState(false); // Controla si el panel está desplegado

  // Información simulada
  const fieldInfo = {
    investigacion: {
      title: "Investigación",
      info: "Número de acciones de investigación propuestas en el año 2023.",
      history: ["2022-23: 8", "2021-22: 10", "2020-21: 5"],
    },
    titulaciones: {
      title: "Titulaciones",
      info: "Número de acciones de titulaciones propuestas en el año 2023.",
      history: ["2022-23: 8", "2021-22: 9", "2020-21: 7"],
    },
    servicios: {
      title: "Servicios",
      info: "Número de acciones de servicios propuestas en el año 2023.",
      history: ["2022-23: 5", "2021-22: 6", "2020-21: 3"],
    },
  };

  // Maneja la selección de un campo
  const handleFieldClick = (fieldKey) => {
    setSelectedField(fieldKey);
    setPanelOpen(true);
  };

  return (
    <Box sx={{ padding: 4 }}>
      <Grid container spacing={2}>
        {/* Columna del formulario */}
        <Grid item xs={6}>
          <Typography variant="h6">Valores de los indicadores:</Typography>
          <TextField
            label="Investigación"
            fullWidth
            margin="normal"
            onFocus={() => handleFieldClick("investigacion")}
          />
          <TextField
            label="Titulaciones"
            fullWidth
            margin="normal"
            onFocus={() => handleFieldClick("titulaciones")}
          />
          <TextField
            label="Servicios"
            fullWidth
            margin="normal"
            onFocus={() => handleFieldClick("servicios")}
          />
        </Grid>

        {/* Panel informativo */}
        <Slide direction="left" in={panelOpen} mountOnEnter unmountOnExit>
          <Grid item xs={6}>
            <Box
              sx={{
                padding: 4,
                border: "1px solid #ccc",
                borderRadius: 2,
                backgroundColor: "#f9f9f9",
              }}
            >
              {selectedField && (
                <>
                  <Typography variant="h6">{fieldInfo[selectedField].title}</Typography>
                  <Typography variant="body1" sx={{ marginBottom: 2 }}>
                    {fieldInfo[selectedField].info}
                  </Typography>
                  <Typography variant="subtitle2">Historial del indicador:</Typography>
                  <ul>
                    {fieldInfo[selectedField].history.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </>
              )}
            </Box>
          </Grid>
        </Slide>
      </Grid>
    </Box>
  );
};

export default IndInstance2;
