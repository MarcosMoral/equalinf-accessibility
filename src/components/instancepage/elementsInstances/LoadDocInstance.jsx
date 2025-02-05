import React, { useState, useEffect } from "react";
import { TextField, Box, Typography, Button, FormControl, IconButton } from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import Grid from "@mui/material/Grid2";
import DocumentInstanceService from "../../service/instances/DocumentInstanceService";

function LoadDocInstance({ handleCloseModal, selectedDoc }) {

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const res = await DocumentInstanceService.updateDocicator(selectedDocGroup.id, DocData, token);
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
      <Typography
        component="h1"
        variant="h4"
        textAlign="center"
        sx={{ fontSize: "clamp(2rem, 10vw, 2.15rem)", marginBottom: 2 }}
      >
        Subir/Actualizar el documento de referencia
      </Typography>
      <Typography
        component="h2"
        variant="h6"
        textAlign="center"
        sx={{ fontSize: "clamp(1rem, 5vw, 1.5rem)", marginBottom: 2 }}
      >
        {`${selectedDoc.coding} - ${selectedDoc.document_name}`}
      </Typography>

      <Grid container spacing={0} columns={16}>
        <Grid item xs={6} sx={{ borderRight: "1px solid #ddd", padding: 2, boxSizing: "border-box" }} size={8}>
        </Grid>
      </Grid>

      <Box sx={{ textAlign: "center", marginTop: 4 }}>
        <Button
          fullWidth
          type="submit"
          variant="contained"
          onClick={handleSubmit}
        >
          Subir/Actualizar documento de referencia
        </Button>
      </Box>
    </Box>
  );
}

export default LoadDocInstance;