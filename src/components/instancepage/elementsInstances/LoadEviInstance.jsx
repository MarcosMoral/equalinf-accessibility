import React, { useState } from "react";
import { TextField, Box, Typography, Button, FormControl, Stack, } from "@mui/material";
import Grid from "@mui/material/Grid2";
import EvidenceInstanceService from "../../service/instances/EvidenceInstanceService";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DownloadIcon from '@mui/icons-material/Download';
import { styled } from "@mui/system";
import { IconButton } from '@mui/material';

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

function LoadEviInstance({ handleCloseModal, selectedEvi, dbstate }) {
  const [errorMessage, setErrorMessage] = useState("");
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState(selectedEvi.path ?
    selectedEvi.path.split('\\').pop().replace(/^\d+_/, '') : ""
  );
  const [eviData, setEviData] = useState(true);

  const [validLink, setValidLink] = useState(null);
  const [showValidityPrompt] = useState(fileName !== "" && !selectedEvi.valid);
  const [textFieldDisabled, setTextFieldDisabled] = useState(fileName !== "" && !selectedEvi.valid);

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setFileName(selectedFile.name);
      setEviData(false);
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
      setFileName(selectedEvi.path ?
        selectedEvi.path.split('\\').pop().replace(/^\d+_/, '') : "");
      setTextFieldDisabled(true);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setErrorMessage("Debe seleccionar un archivo antes de subirlo.");
      return;
    }
    try {
      const token = localStorage.getItem("token");
      const res = await EvidenceInstanceService.uploadEvidenceFile(selectedEvi.id, file, token);
      if (res.error) {
        setErrorMessage(res.error);
      } else {
        setErrorMessage("");
        handleCloseModal(true);
      }
    } catch (error) {
      setErrorMessage("Error al subir la evidencia");
      console.error(error);
    }
  };

  const handleDownload = async () => {
    try {
      const token = localStorage.getItem("token");
      await EvidenceInstanceService.downloadEvidenceFile(selectedEvi.id, token);
    } catch (error) {
      console.error("No se pudo descargar el archivo", error);
    }
  };

  const handleValidation = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const res = await EvidenceInstanceService.validEvidenceFile(selectedEvi.id, token);
      if (res.error) {
        setErrorMessage(res.error);
      } else {
        setErrorMessage("");
        handleCloseModal(true);
      }
    } catch (error) {
      setErrorMessage("Error al validar la evidencia");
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
        {dbstate === 'Desplegado' ? "Subir la evidencia" : "Evidencia"}
      </Typography>
      <Typography
        component="h2"
        variant="h4"
        textAlign="center"
        sx={{ width: '100%', fontSize: 'clamp(1rem, 5vw, 1.5rem)' }}
      >
        {`${selectedEvi.coding} ${selectedEvi.evidence_name}`}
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
            label="Fichero de evidencia guardado en el sistema"
            value={fileName ? fileName : "No ha seleccionado ningún archivo"}
            disabled={true}
          />

          <IconButton
            onClick={handleDownload}
            style={{ backgroundColor: !fileName || !eviData ? '#d3d3d3' : '#1976d2', color: !fileName || !eviData ? '#595959' : 'white', borderRadius: '100%', width: "50px", height: "50px" }}
            disabled={!fileName || !eviData}
          >
            <DownloadIcon />
          </IconButton>
        </Stack>
        {dbstate === 'Desplegado' ? (<>
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Button component="label" variant="contained" startIcon={<CloudUploadIcon />} disabled={textFieldDisabled}>
              Seleccionar archivo
              <VisuallyHiddenInput type="file" onChange={handleFileChange} />
            </Button>
          </Box>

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
            <Button fullWidth type="submit" variant="contained" onClick={handleSubmit} disabled={!file}>
              Subir evidencia
            </Button>
          </>) :
            <Button
              fullWidth
              type="submit"
              variant="contained"
              onClick={handleValidation}
            >
              Confirmar vigencia de la evidencia
            </Button>}
        </>) : null}
      </Box>
    </Grid>
  );
}

export default LoadEviInstance;