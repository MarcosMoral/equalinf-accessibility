import React, { useState } from "react";
import { TextField, Box, Typography, Button, FormControl } from "@mui/material";
import Grid from "@mui/material/Grid2";
import EvidenceInstanceService from "../../service/instances/EvidenceInstanceService";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { styled } from "@mui/system";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  whiteSpace: "nowrap",
  width: 1,
});

function LoadEviInstance({ handleCloseModal, selectedEvi }) {
  const [errorMessage, setErrorMessage] = useState("");
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState(selectedEvi.path ?
    selectedEvi.path.split('\\').pop().replace(/^\d+_/, '') : ""
  );

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setFileName(selectedFile.name);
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

  return (
    <Grid container spacing={2}>
      <Typography
        component="h1"
        variant="h4"
        textAlign="center"
        sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
      >
        Subir la evidencia
      </Typography>
      <Typography
        component="h1"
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
        <TextField
          fullWidth
          margin="normal"
          label="Fichero de evidencia guardado en el sistema"
          value={fileName ? fileName : "No ha seleccionado ningún archivo"}
          disabled={true}
        />

        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Button component="label" variant="contained" startIcon={<CloudUploadIcon />}>
            Seleccionar archivo
            <VisuallyHiddenInput type="file" onChange={handleFileChange} />
          </Button>
        </Box>

        <FormControl>
          {errorMessage && <Typography color="error">{errorMessage}</Typography>}
        </FormControl>
        <Button fullWidth type="submit" variant="contained" onClick={handleSubmit} disabled={!file}>
          Subir evidencia
        </Button>

      </Box>
    </Grid>
  );
}

export default LoadEviInstance;