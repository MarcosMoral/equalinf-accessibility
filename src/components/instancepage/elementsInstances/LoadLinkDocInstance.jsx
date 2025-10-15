import React, { useState } from "react";
import { TextField, Box, Typography, Button, FormControl } from "@mui/material";
import Grid from "@mui/material/Grid2";
import DocumentInstanceService from "../../service/instances/DocumentInstanceService";
import { Stack } from "@mui/system";
import UserService from '../../service/UserService';

// imports for radio selection
import { Radio, RadioGroup, FormControlLabel, FormLabel } from '@mui/material';

const initialData = {
  field: '',
}

function LoadLinkDocInstance({ handleCloseModal, selectedDoc, dbstate }) {
  const [errorMessage, setErrorMessage] = useState("");
  const [docData, setDocData] = useState(initialData);
  const [fileName, setFileName] = useState(selectedDoc.path);
  const [validLink, setValidLink] = useState(null);
  const [showValidityPrompt] = useState(fileName !== null && !selectedDoc.valid && !selectedDoc.linked);
  const [textFieldDisabled, setTextFieldDisabled] = useState((fileName !== null && !selectedDoc.valid) || selectedDoc.linked);

  const [omission_reason, setOmissionReason] = useState(selectedDoc.omission_reason);

  const handleInputChangeLink = (e) => {
    setDocData((prevDocData) => ({
      ...prevDocData,
      field: e.target.value
    }));
    setFileName(e.target.value);
  };

  const handleTypeChange = (e) => {
    const newValid = e.target.value === "true";
    setValidLink(newValid);
    if (!newValid) {
      setFileName("");
      setTextFieldDisabled(false);
    }
    else {
      setFileName(selectedDoc.path);
      setTextFieldDisabled(true);
    }
  };

  const handleOmissionReasonChange = (e) => {
    setOmissionReason(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const databaseName = localStorage.getItem('databaseName');
      if (docData.field) {
        const res = await DocumentInstanceService.uploadDocumentLink(databaseName, selectedDoc.id, docData, token);
        if (res.error) {
          setErrorMessage(res.error);
        } else {
          setErrorMessage("");
          handleCloseModal(true);
        }
      }
      if (omission_reason !== selectedDoc.omission_reason) {
        const res = await DocumentInstanceService.set_omission_reason(databaseName, selectedDoc.id, omission_reason, token);
        if (res.error) {
          setErrorMessage(res.error);
        } else {
          setErrorMessage("");
          handleCloseModal(true);
        }
      }
    } catch (error) {
      setErrorMessage("Error al subir/actualizar el documento de referencia");
      console.error(error);
    }
  };

  const handleValidation = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const databaseName = localStorage.getItem('databaseName');
      const res = await DocumentInstanceService.validDocumentFile(databaseName, selectedDoc.id, token);
      if (res.error) {
        setErrorMessage(res.error);
      } else {
        setErrorMessage("");
        handleCloseModal(true);
      }
    } catch (error) {
      setErrorMessage("Error al validar el documento de referencia");
      console.error(error);
    }
  };

  return (
    <Grid container spacing={2}>
      <Typography
        component="h1"
        variant="h4"
        textAlign="center"
        sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
      >
        {(dbstate === 'En curso' || (dbstate === 'Cerrado' && UserService.adminOnly())) && !selectedDoc.linked ? "Subir/Actualizar el documento de referencia" : "Documento de referencia"}
      </Typography>
      <Typography
        component="h2"
        variant="h4"
        textAlign="center"
        sx={{ width: '100%', fontSize: 'clamp(1rem, 5vw, 1.5rem)' }}
      >
        {`${selectedDoc.coding} ${selectedDoc.document_name}`}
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
        {(dbstate === 'En curso' || (dbstate === 'Cerrado' && UserService.adminOnly())) ? (
          <TextField
            fullWidth
            required
            margin="normal"
            label="Enlace al documento de referencia guardado en el sistema"
            value={fileName}
            onChange={handleInputChangeLink}
            disabled={textFieldDisabled}
            sx={{ backgroundColor: fileName && !docData.field ? "#F0F0F0" : 'white' }}
          />
        ) : (
          <Stack direction="row" spacing={1}>
            <Typography>
              Enlace al documento de referencia guardado en el sistema:
            </Typography>
            <Typography
              component="a"
              href={fileName ? (fileName.startsWith('http') ? fileName : `http://${fileName}`) : undefined}
              target="_blank"
              rel="noopener noreferrer"
              sx={{ color: "blue", textDecoration: "underline", cursor: "pointer" }}
            >
              {fileName}
            </Typography>
          </Stack>
        )}
        {showValidityPrompt && (
          <FormControl>
            <FormLabel id="type">Este enlace proviene del SAIC del año pasado. ¿Sigue estando vigente?:</FormLabel>
            <RadioGroup
              aria-labelledby="type"
              name="type"
              value={validLink}
              onChange={handleTypeChange}
            >
              <FormControlLabel value="true" control={<Radio />} label="Sí, el documento de referencia sigue estando vigente" />
              <FormControlLabel value="false" control={<Radio />} label="No, el documento de referencia ya no está vigente y tengo que actualizarlo" />
            </RadioGroup>
          </FormControl>
        )}

        {(dbstate === 'Cerrado' && UserService.adminOnly() && !selectedDoc.path) && (
          <TextField
            fullWidth
            margin="normal"
            label="Razón de omisión"
            value={omission_reason}
            onChange={handleOmissionReasonChange}
            //disabled
            multiline
            rows={5}
          />)}

        {(dbstate === 'En curso' || (dbstate === 'Cerrado' && UserService.adminOnly())) && !validLink && !selectedDoc.linked && (
          <>
            <FormControl>
              {errorMessage && <Typography color="error">{errorMessage}</Typography>}
            </FormControl>
            <Button
              fullWidth
              type="submit"
              variant="contained"
              onClick={handleSubmit}
              disabled={!docData.field && (omission_reason === selectedDoc.omission_reason)}
            >
              Subir/Actualizar documento de referencia
            </Button>
          </>
        )}

        {validLink && (
          <Button
            fullWidth
            type="submit"
            variant="contained"
            onClick={handleValidation}
            sx={{ mt: 2 }}
          >
            Confirmar vigencia del documento de referencia
          </Button>
        )}
      </Box>
    </Grid>
  );
}

export default LoadLinkDocInstance;