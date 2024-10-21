import React from 'react';
import { styled } from '@mui/material/styles';
import MuiCard from '@mui/material/Card';

class CardComponent {
  constructor(theme) {
    // Define el componente Card utilizando el tema recibido
    this.Card = styled(MuiCard)(({ theme }) => ({
      display: 'flex',
      flexDirection: 'column',
      alignSelf: 'center',
      width: '800px',
      padding: theme.spacing(12),
      gap: theme.spacing(2),
      margin: 'auto',
      [theme.breakpoints.up('sm')]: {
        maxWidth: '800px',
      },
      boxShadow:
        'hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px',
      ...theme.applyStyles('dark', {
        boxShadow:
          'hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px',
      }),
    }));
  }

  // Método para obtener el componente Card
  getComponent() {
    return this.Card;
  }
}

export default CardComponent;
