import React, { useState } from "react";
import { Grid, TextField, Typography, Box } from "@mui/material";

const IndInstance = () => {
  const [selectedField, setSelectedField] = useState(null);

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
            onFocus={() => setSelectedField("investigacion")}
          />
          <TextField
            label="Titulaciones"
            fullWidth
            margin="normal"
            onFocus={() => setSelectedField("titulaciones")}
          />
          <TextField
            label="Servicios"
            fullWidth
            margin="normal"
            onFocus={() => setSelectedField("servicios")}
          />
        </Grid>

        {/* Columna informativa */}
        <Grid item xs={6}>
          <Box
            sx={{
              padding: 4,
              border: "1px solid #ccc",
              borderRadius: 2,
              backgroundColor: "#f9f9f9",
              height: "100%",
            }}
          >
            {selectedField ? (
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
            ) : (
              <Typography variant="body1">
                Selecciona un campo para ver la información.
              </Typography>
            )}
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default IndInstance;
