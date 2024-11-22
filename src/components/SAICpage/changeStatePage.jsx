import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

function ChangeStatePage({ open, handleClose, handleConfirm }) {
  const [timeLeft, setTimeLeft] = useState(5); // Tiempo en segundos
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);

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

  return (
    <Dialog
      open={open}
      onClose={handleClose}

      PaperProps={{
        component: 'form',
        onSubmit: (event) => {
          event.preventDefault();
          if (!isButtonDisabled) {
            handleConfirm(); // Confirmar solo si el botón está habilitado
          }
        },
        sx: { backgroundImage: 'none' },
      }}
    >
      <DialogTitle>Confirmar Cambio de Estado</DialogTitle>
      <DialogContent
        sx={{
          wordWrap: 'break-word', // Ajusta el texto largo
          boxSizing: 'border-box', // Incluye padding y bordes dentro del ancho
          padding: '16px', // Ajusta el espacio interno
          maxWidth: '100%', // Prevenir desbordamiento horizontal
          overflowX: 'hidden', // Deshabilita el scroll horizontal
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          width: '100%'
        }}
      >
        <DialogContentText
          sx={{
            margin: '0', // Elimina márgenes extras
            wordBreak: 'break-word', // Permite que las palabras largas se partan y no causen desbordamiento
            lineHeight: '1.5', // Ajusta la altura de línea para reducir la separación
          }}
        >
          ¿Estás seguro de que deseas cambiar el estado? <br />
          El botón "Continuar" estará habilitado en {timeLeft} segundos.
        </DialogContentText>
      </DialogContent>
      <DialogActions sx={{ pb: 3, px: 3 }}>
        <Button onClick={handleClose}>Cancelar</Button>
        <Button variant="contained" type="submit" disabled={isButtonDisabled}>
          {isButtonDisabled ? `Esperando (${timeLeft}s)` : 'Continuar'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

ChangeStatePage.propTypes = {
  handleClose: PropTypes.func.isRequired,
  handleConfirm: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
};

export default ChangeStatePage;
