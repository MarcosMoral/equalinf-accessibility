import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Backdrop, CircularProgress, useMediaQuery, Typography, Paper, Box } from '@mui/material';
import { useTheme } from '@mui/material/styles';

function ConfirmPopUp({ open, handleClose, handleConfirm }) {
  const [timeLeft, setTimeLeft] = useState(5); // Tiempo en segundos
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);
  const [loading, setLoading] = useState(false); // Estado para el Backdrop

  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));

  useEffect(() => {
    if (open) {
      setTimeLeft(5); // Reiniciar el temporizador al abrir
      setIsButtonDisabled(true); // Deshabilitar el botón inicialmente

      // Temporizador que decrementa cada segundo
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer); // Detener el temporizador al llegar a 0
            setIsButtonDisabled(false); // Habilitar el botón
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      // Limpiar el temporizador si el popup se cierra
      return () => clearInterval(timer);
    }
  }, [open]);


  const handleConfirmWithLoading = async () => {
    setLoading(true); // Mostrar el Backdrop
    try {
      await handleConfirm(); // Ejecutar la función de confirmación
    } catch (error) {
      console.error('Error al confirmar:', error);
    } finally {
      setLoading(false); // Ocultar el Backdrop
    }
  };

  return (
    <>
      {/* Diálogo principal */}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        PaperProps={{
          component: 'form',
          onSubmit: (event) => {
            event.preventDefault();
            if (!isButtonDisabled) {
              handleConfirmWithLoading(); // Confirmar con el overlay de carga
            }
          },
          sx: { backgroundImage: 'none' },
        }}
      >
        <DialogTitle>
          <b>
            Añadir nuevos valores al atributo
          </b>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <DialogContentText color='warning'>
              Esta acción volverá a desplegar parcialmente el SAIC seleccionado. <br />
              Es decir creará nuevas instancias sin modificar las ya existentes. <br />
              ¿Estás seguro de que deseas añadir nuevos valores? <br />
              Se habilitará el botón "Confirmar" en {timeLeft} segundos.
            </DialogContentText>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancelar</Button>
          <Button variant="contained" type="submit" disabled={isButtonDisabled}>
            {isButtonDisabled ? `Esperando (${timeLeft} seg)` : 'Confirmar'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Backdrop para bloquear la interacción */}
      <Backdrop
        open={loading}
        sx={{
          color: '#fff',
          zIndex: (theme) => theme.zIndex.modal + 1, // Aseguramos que sea más alto que el Dialog
        }}
      >
        <CircularProgress color="inherit" size="4rem" />
      </Backdrop>
    </>
  );
}

ConfirmPopUp.propTypes = {
  handleClose: PropTypes.func.isRequired,
  handleConfirm: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
};

export default ConfirmPopUp;