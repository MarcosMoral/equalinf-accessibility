import React, { useState, useEffect } from "react";
import { TextField, Box, Typography, Button, FormControl, IconButton, Collapse, Checkbox, FormControlLabel, FormHelperText } from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import CloseIcon from "@mui/icons-material/Close";
import Grid from "@mui/material/Grid2";
import IndicatorInstanceService from "../../service/instances/IndicatorInstanceService";
import InputAdornment from '@mui/material/InputAdornment';
import Autocomplete from '@mui/material/Autocomplete';
import UserService from '../../service/UserService';
import { useDatabase } from '../../../context/DatabaseContext';

function LoadIndInstance({ handleCloseModal, selectedIndGroup, dbstate }) {
  const { databaseName } = useDatabase();
  const [indData, setIndData] = useState({});
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedIndicator, setSelectedIndicator] = useState(null);
  const [showInfo, setShowInfo] = useState(false);
  const [initialData, setInitialData] = useState({});
  const [enableFields, setEnableFields] = useState({});
  const [validationErrors, setValidationErrors] = useState({});

  useEffect(() => {
    const initial = {};
    const current = {};
    const enableFields = {};
    selectedIndGroup.indicators.forEach(indicator => {
      initial[indicator.id] = indicator.field || "";
      current[indicator.id] = indicator.field || "";
      enableFields[indicator.id] = indicator.enable;
    });
    setInitialData(initial);
    setIndData(current);
    setEnableFields(enableFields);
  }, [selectedIndGroup]);

  // Manejo para booleanos
  const handleBooleanInputChange = (e, value, id) => {
    setIndData((prevIndData) => ({
      ...prevIndData,
      [id]: value ?? "", // Asegura que el valor siempre sea una cadena
    }));
  };
  // Manejo para numérico y porcentaje
  const handleNumericOrPercentageInputChange = (e, id, type) => {
    const raw = e.target.value || "";
    const digitsOnly = raw.replace(/[^0-9]/g, "");
    let inputValue = digitsOnly;
    let errorMsg = "";

    // detectar caracteres no numéricos
    if (raw !== digitsOnly) {
      errorMsg = "Solo se permiten números";
    }

    // límite para porcentaje
    if (type === 'Porcentaje') {
      if (digitsOnly !== "" && Number(digitsOnly) > 100) {
        inputValue = "100";
        errorMsg = "El porcentaje máximo es 100";
      }
    }

    setIndData((prevIndData) => ({
      ...prevIndData,
      [id]: inputValue,
    }));

    setValidationErrors((prev) => {
      const next = { ...prev };
      if (errorMsg) next[id] = errorMsg;
      else delete next[id];
      return next;
    });
  };
  // Manejo para texto plano
  const handlePlainTextInputChange = (e, id) => {
    setIndData((prevIndData) => ({
      ...prevIndData,
      [id]: e.target.value,
    }));
  };

  const handleCheckEnableChange = (e, id) => {
    setEnableFields((prevEnableFields) => ({ ...prevEnableFields, [id]: e.target.checked }));
  }

  // Funciones para manejar el clic en el botón de información
  const handleInfoClick = (indicator) => {
    setSelectedIndicator(indicator);
  };
  const handleToggleInfo = (indicator) => {
    setShowInfo(true); // activa la columna
    setSelectedIndicator(indicator);
  };
  const handleCloseInfo = () => {
    setShowInfo(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      let hasErrors = false;

      for (const indicator of selectedIndGroup.indicators) {
        const currentEnable = enableFields[indicator.id];
        const initialEnable = indicator.enable;

        if (currentEnable !== initialEnable) {
          try {
            const res = await IndicatorInstanceService.changeEnable(
              databaseName,
              indicator.id,
              {
                enable: currentEnable,
                field: indData[indicator.id] || ""
              },
              token
            );
            if (res.error) hasErrors = true;
          } catch (err) {
            console.error(err);
            hasErrors = true;
          }
        }

        if (enableFields[indicator.id]) {
          const currentValue = indData[indicator.id];
          const initialValue = initialData[indicator.id];
          // Solo enviar si hay cambio y no está vacío
          if (currentValue !== initialValue && currentValue !== "") {
            try {
              const res = await IndicatorInstanceService.updateIndicator(
                databaseName,
                indicator.id,
                { field: currentValue },
                token
              );
              if (res.error) hasErrors = true;
            } catch (err) {
              console.error(err);
              hasErrors = true;
            }
          }
        }
      }
      if (!hasErrors) {
        handleCloseModal(true);
      } else {
        setErrorMessage('Algunos indicadores no se pudieron actualizar');
      }

    } catch (error) {
      setErrorMessage('Error al registrar los cambios');
      console.error(error);
    }
  };

  return (
    <Box>
      {/* Título principal */}
      <Typography
        component="h1"
        variant="h4"
        textAlign="center"
        sx={{ fontSize: "clamp(2rem, 10vw, 2.15rem)", marginBottom: 2 }}
      >
        {(dbstate === 'En curso' || (dbstate === 'Cerrado' && UserService.adminOnly())) ? "Rellenar indicadores" : "Indicadores"}
      </Typography>
      <Typography
        component="h2"
        variant="h4"
        //textAlign="center"
        sx={{ fontSize: "clamp(1rem, 5vw, 1.5rem)" }}
      >
        {`${selectedIndGroup.coding} ${selectedIndGroup.indicator_group_name}`}
      </Typography>
      <Typography
        component="h3"
        variant="h4"
        //textAlign="center"
        sx={{ fontSize: "clamp(1rem, 5vw, 1.5rem)", marginBottom: 2, display: "flex", alignItems: "center", justifyContent: "space-between" }}
      >
        {`Proveedor de Datos: ${selectedIndGroup.origin}`}
        <Button
          variant="outlined"
          sx={{ ml: 2, textTransform: "none" }}
          onClick={() => setShowInfo(!showInfo)}
        >
          {showInfo ? "Ocultar" : "Mostrar"} detalles
        </Button>
      </Typography>

      {/* Leyenda de Opcionalidad */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          gap: 3,
          ml: 1, // leve sangría
        }}
      >
        <Typography variant="body1">Leyenda de Opcionalidad:</Typography>
        {/* Opcional pendiente de rellenar */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Checkbox checked sx={{ p: 0, pointerEvents: "none" }} />
          <Typography variant="body2">Opcional pendiente de rellenar</Typography>
        </Box>
        {/* Opcional sin obligación de rellenar */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Checkbox sx={{ p: 0, pointerEvents: "none" }} />
          <Typography variant="body2">Opcional sin obligación de rellenar</Typography>
        </Box>
        {/* Obligatorio */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Checkbox disabled checked sx={{ p: 0, pointerEvents: "none" }} />
          <Typography variant="body2">Obligatorio</Typography>
        </Box>
      </Box>

      <Grid container spacing={0} columns={16} sx={{ height: '50vh' }}>
        {/* Columna izquierda: Formulario */}
        <Grid item xs={6}
          sx={{
            borderRight: showInfo ? "1px solid #ddd" : "none",
            padding: 2,
            boxSizing: "border-box",
            height: '100%', // Hereda la altura del contenedor padre
            display: 'flex',
            flexDirection: 'column',
            transition: "all 0.1s ease"
          }}
          size={showInfo ? 10 : 16}>
          <Box sx={{
            display: "flex",
            flexDirection: "column",
            overflowY: 'auto', // Habilita scroll vertical
            gap: 1, // Espacio entre elementos
            flex: 1, // Ocupa todo el espacio disponible
            pr: 1, // Padding para evitar que el scroll tape contenido
            // Ajuste para padding
          }}>
            {selectedIndGroup.indicators.map((indicator) => {
              const codingMatch = indicator.coding?.match(/\[([^\]]+)\]/)?.[1];
              return (
                <FormControl key={indicator.id} sx={{ width: '100%' }}>
                  <Box sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}>
                    <Typography variant="body1" sx={{ fontWeight: selectedIndicator === indicator ? 'bold' : 'normal' }}>
                      {indicator.indicator_name}
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: selectedIndicator === indicator ? 'bold' : 'normal', flexShrink: 0, ml: 1 }}>
                      {codingMatch ? `[${codingMatch}]` : ""}
                    </Typography>
                  </Box>
                {indicator.type === 'Booleano' ? (    // Manejo para booleanos
                  <Box sx={{ display: "flex", alignItems: "center", position: "relative" }}>
                    <Checkbox
                      checked={enableFields[indicator.id] || false}
                      onChange={(e) => handleCheckEnableChange(e, indicator.id)}
                      disabled={!indicator.optional}
                    />
                    <Autocomplete
                      options={['Sí-Verdadero', 'No-Falso']}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          id={`field-${indicator.id}`}
                          name={`field-${indicator.id}`}
                          label={"Indicador de tipo Booleano"}
                          fullWidth
                          margin="dense"
                          sx={{ backgroundColor: indData[indicator.id] && indData[indicator.id] === initialData[indicator.id] ? "#F0F0F0" : 'white' }}
                        />
                      )}
                      value={indData[indicator.id] || ""}
                      onChange={(e, value) => handleBooleanInputChange(e, value, indicator.id)}
                      onFocus={() => setSelectedIndicator(indicator)}
                      sx={{ flex: 1 }} // Ocupa el espacio restante
                      disabled={(dbstate !== 'En curso' && !UserService.adminOnly()) || !enableFields[indicator.id]}
                    />
                  </Box>
                ) : indicator.type === 'Porcentaje' || indicator.type === 'Numérico' ? (  // Manejo para numérico y porcentaje
                  <Box sx={{ display: "flex", alignItems: "center", position: "relative" }}>
                    <FormControl >
                      <Checkbox
                        checked={enableFields[indicator.id] || false}
                        onChange={(e) => handleCheckEnableChange(e, indicator.id)}
                        disabled={!indicator.optional}
                      />
                      {validationErrors[indicator.id] && (
                        <FormHelperText> </FormHelperText>
                      )}
                    </FormControl>
                    <TextField
                      fullWidth
                      id={`field-${indicator.id}`}
                      name={`field-${indicator.id}`}
                      label={`Indicador de tipo ${indicator.type}`}
                      variant="outlined"
                      value={indData[indicator.id] || ""}
                      onChange={(e) => handleNumericOrPercentageInputChange(e, indicator.id, indicator.type)}
                      onFocus={() => {
                        setSelectedIndicator(indicator);
                        // limpiar error al enfocar
                        setValidationErrors(prev => { const c = { ...prev }; delete c[indicator.id]; return c; });
                      }}
                      slotProps={{
                        input: indicator.type === 'Porcentaje'
                          ? { endAdornment: <InputAdornment position="end">%</InputAdornment> }
                          : undefined,
                        htmlInput: {
                          maxLength: indicator.type === 'Porcentaje' ? 3 : undefined,
                          pattern: '[0-9]*'      // Solo permite números
                        }
                      }}
                      error={!!validationErrors[indicator.id]}
                      helperText={validationErrors[indicator.id] || ""}
                      margin="dense"
                      disabled={(dbstate !== 'En curso' && !UserService.adminOnly()) || !enableFields[indicator.id]}
                      sx={{ backgroundColor: indData[indicator.id] && indData[indicator.id] === initialData[indicator.id] ? "#F0F0F0" : 'white' }}
                    />
                  </Box>
                ) : (   // Manejo para texto plano
                  <Box sx={{ display: "flex" }}>
                    <Checkbox
                      checked={enableFields[indicator.id] || false}
                      onChange={(e) => handleCheckEnableChange(e, indicator.id)}
                      disabled={!indicator.optional}
                    />
                    <TextField
                      fullWidth
                      id={`field-${indicator.id}`}
                      name={`field-${indicator.id}`}
                      label={"Indicador de tipo Texto"}
                      variant="outlined"
                      value={indData[indicator.id] || ""}
                      onChange={(e) => handlePlainTextInputChange(e, indicator.id)}
                      onFocus={() => setSelectedIndicator(indicator)}
                      margin="dense"
                      disabled={(dbstate !== 'En curso' && !UserService.adminOnly()) || !enableFields[indicator.id]}
                      sx={{ backgroundColor: indData[indicator.id] && indData[indicator.id] === initialData[indicator.id] ? "#F0F0F0" : 'white' }}
                    />
                  </Box>
                )}
              </FormControl>
            );})}
          </Box>
        </Grid>

        {/* Columna derecha: Información */}
        <Collapse in={showInfo} orientation="horizontal" sx={{ flex: 1 }}>
          <Grid item sx={{ padding: 2, boxSizing: "border-box", height: '100%', transition: "all 0.1s ease" }} size={showInfo}>
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <IconButton onClick={handleCloseInfo} sx={{ mr: 1 }}>
                <CloseIcon color="error" />
              </IconButton>
              <Typography
                component="h4"
                variant="h5"
              >
                Información del Indicador
              </Typography>
            </Box>
            {selectedIndicator ? (
              <Box>
                <Typography variant="body1"><strong>Código:</strong> {selectedIndicator.coding}</Typography>
                <Typography variant="body1"><strong>Forma de cálculo:</strong> {selectedIndicator.calc_method}</Typography>
                <Typography variant="body1"><strong>Periodicidad:</strong> {selectedIndicator.period}</Typography>
                <Typography variant="body1"><strong>Tipo:</strong> {selectedIndicator.type}</Typography>
                <Typography variant="body1"><strong>Estándar:</strong> {selectedIndicator.standard}</Typography>
                <Typography variant="body1"><strong>Grupo:</strong> {selectedIndicator.indicatorGroup.indicator_group_name}</Typography>
                <Typography variant="body1"><strong>Fuente:</strong> {selectedIndicator.indicatorGroup.process.responsible_unit.unit_name}</Typography>
                {(dbstate === 'Cerrado' && UserService.adminOnly() && !selectedIndicator.field) && (
                  <Typography variant="body1"><strong>Razón de omisión:</strong>
                    {selectedIndicator.omission_reason || ""}
                  </Typography>
                )}
              </Box>
            ) : (
              <Typography variant="body1">Seleccione un indicador para ver sus detalles</Typography>
            )}
          </Grid>
        </Collapse>
      </Grid>

      {(dbstate === 'En curso' || (dbstate === 'Cerrado' && UserService.adminOnly())) ? (<>
        <Box sx={{ textAlign: "center", marginTop: 4 }}>
          <FormControl>
            {errorMessage && <Typography color="error">{errorMessage}</Typography>}
          </FormControl>
          <Button
            fullWidth
            type="submit"
            variant="contained"
            onClick={handleSubmit}
          >
            Añadir Indicadores
          </Button>
        </Box>
      </>) : null}
    </Box>
  );
}

export default LoadIndInstance;