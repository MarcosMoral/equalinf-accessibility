import React, { useState } from "react";
import { TextField, Box, Typography, Button, FormControl, Stack, } from "@mui/material";
import Grid from "@mui/material/Grid2";
import EvidenceInstanceService from "../../service/instances/EvidenceInstanceService";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DownloadIcon from '@mui/icons-material/Download';
import { styled } from "@mui/system";
import { IconButton } from '@mui/material';
import UserService from '../../service/UserService';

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
    selectedEvi.path.split('/').pop().replace(/^\d+_/, '') : ""
  );
  const [eviData, setEviData] = useState(true);
  const [omission_reason, setOmissionReason] = useState(selectedEvi.omission_reason);


  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setFileName(selectedFile.name);
      setEviData(false);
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
        const res = await EvidenceInstanceService.uploadEvidenceFile(databaseName, selectedEvi.id, file, token);
        if (res.error) {
          setErrorMessage(res.error);
        } else {
          setErrorMessage("");
          handleCloseModal(true);
        }
      }
      if (omission_reason !== selectedEvi.omission_reason) {
        const res = await EvidenceInstanceService.set_omission_reason(databaseName, selectedEvi.id, omission_reason, token);
        if (res.error) {
          setErrorMessage(res.error);
        } else {
          setErrorMessage("");
          handleCloseModal(true);
        }
      }
    } catch (error) {
      setErrorMessage("Error al subir la evidencia");
      console.error(error);
    }
  };

  const handleDownload = async () => {
    try {
      const token = localStorage.getItem("token");
      const databaseName = localStorage.getItem('databaseName');
      await EvidenceInstanceService.downloadEvidenceFile(databaseName, selectedEvi.id, token);
    } catch (error) {
      console.error("No se pudo descargar el archivo", error);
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
        {(dbstate === 'En curso' || (dbstate === 'Cerrado' && UserService.adminOnly())) && !selectedEvi.linked ? "Subir la evidencia" : "Evidencia"}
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
        {(dbstate === 'En curso' || (dbstate === 'Cerrado' && UserService.adminOnly())) && !selectedEvi.linked ? (<>
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Button component="label" variant="contained" startIcon={<CloudUploadIcon />}>
              Seleccionar archivo
              <VisuallyHiddenInput type="file" onChange={handleFileChange} />
            </Button>
          </Box>
          {(dbstate === 'Cerrado' && UserService.adminOnly() && !selectedEvi.path) && (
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

          <FormControl>
            {errorMessage && <Typography color="error">{errorMessage}</Typography>}
          </FormControl>
          <Button fullWidth type="submit" variant="contained" onClick={handleSubmit} disabled={!file && (omission_reason === selectedEvi.omission_reason)}>
            Subir evidencia
          </Button>
        </>) : null}
      </Box>
    </Grid>
  );
}

export default LoadEviInstance;