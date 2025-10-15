import React, { useEffect, useState } from "react";
import { TextField, Box, Typography, Button, FormControl, Stack, } from "@mui/material";
import Grid from "@mui/material/Grid2";
import DocumentInstanceService from "../../service/instances/DocumentInstanceService";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DownloadIcon from '@mui/icons-material/Download';
import { styled } from "@mui/system";
import { IconButton } from '@mui/material';
import UserService from '../../service/UserService';

// imports for radio selection
import { Radio, RadioGroup, FormControlLabel, FormLabel } from '@mui/material';

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  whiteSpace: "nowrap",
  width: 1,
});

function LoadDocInstance({ handleCloseModal, selectedDoc, dbstate }) {
  const [errorMessage, setErrorMessage] = useState("");
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState(selectedDoc.path ?
    selectedDoc.path.split('/').pop().replace(/^\d+_/, '') : ""
  );
  const [docData, setDocData] = useState(true);
  const [omission_reason, setOmissionReason] = useState(selectedDoc.omission_reason);

  const [validLink, setValidLink] = useState(null);
  const [showValidityPrompt] = useState(fileName !== "" && !selectedDoc.valid);
  const [textFieldDisabled, setTextFieldDisabled] = useState(fileName !== "" && !selectedDoc.valid);

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setFileName(selectedFile.name);
      setDocData(false);
    }
  };

  const handleTypeChange = (e) => {
    const newValid = e.target.value === "true";
    setValidLink(newValid);
    if (!newValid) {
      setFileName("");
      setTextFieldDisabled(false);
    }
    else {
      setFileName(selectedDoc.path ?
        selectedDoc.path.split('\\').pop().replace(/^\d+_/, '') : "");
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
      if (file) {
        const res = await DocumentInstanceService.uploadDocumentFile(databaseName, selectedDoc.id, file, token);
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

  const handleDownload = async () => {
    try {
      const token = localStorage.getItem("token");
      const databaseName = localStorage.getItem('databaseName');
      await DocumentInstanceService.downloadDocumentFile(databaseName, selectedDoc.id, token);
    } catch (error) {
      console.error("No se pudo descargar el archivo", error);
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
        <Stack direction="row" spacing={2}>
          <TextField
            fullWidth
            margin="normal"
            label="Fichero del documento de referencia guardado en el sistema"
            value={fileName ? fileName : "No ha seleccionado ningún archivo"}
            disabled={true}
          />

          <IconButton
            onClick={handleDownload}
            style={{ backgroundColor: !fileName || !docData ? '#d3d3d3' : '#1976d2', color: !fileName || !docData ? '#595959' : 'white', borderRadius: '100%', width: "50px", height: "50px" }}
            disabled={!fileName || !docData}
          >
            <DownloadIcon />
          </IconButton>
        </Stack>
        {(dbstate === 'En curso' || (dbstate === 'Cerrado' && UserService.adminOnly())) && !selectedDoc.linked ? (<>
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Button component="label" variant="contained" startIcon={<CloudUploadIcon />} disabled={textFieldDisabled}>
              Seleccionar archivo
              <VisuallyHiddenInput type="file" onChange={handleFileChange} />
            </Button>
          </Box>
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

          {showValidityPrompt && (
            <FormControl>
              <FormLabel id="type">Este fichero proviene del SAIC del año pasado. ¿Sigue estando vigente?:</FormLabel>
              <RadioGroup
                aria-labelledby="type"
                name="type"
                value={validLink}
                onChange={handleTypeChange}
              >
                <FormControlLabel value="true" control={<Radio />} label="Sí, el fichero sigue estando vigente" />
                <FormControlLabel value="false" control={<Radio />} label="No, el fichero ya no está vigente y tengo que actualizarlo" />
              </RadioGroup>
            </FormControl>
          )}

          <FormControl>
            {errorMessage && <Typography color="error">{errorMessage}</Typography>}
          </FormControl>
          {!validLink ? (<>
            <Button fullWidth type="submit" variant="contained" onClick={handleSubmit} disabled={!file && (omission_reason === selectedDoc.omission_reason)}>
              Subir/Actualizar documento de referencia
            </Button>
          </>) :
            <Button
              fullWidth
              type="submit"
              variant="contained"
              onClick={handleValidation}
            >
              Confirmar vigencia del documento de referencia
            </Button>}
        </>) : null}
      </Box>
    </Grid>
  );
}

export default LoadDocInstance;