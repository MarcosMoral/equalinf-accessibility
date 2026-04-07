import React from 'react';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';

const FormContainer = styled(Stack)(({ theme }) => ({
    padding: 20,
    marginTop: 'max(8vh, 40px)', // Standardized margin for all forms
    boxSizing: 'border-box',
    '&::before': {
        content: '""',
        display: 'block',
        position: 'absolute',
        zIndex: -1,
        inset: 0,
        backgroundImage:
            'radial-gradient(ellipse at 50% 50%, hsl(210, 100%, 97%), hsl(0, 0%, 100%))',
        backgroundRepeat: 'no-repeat',
        ...theme.applyStyles('dark', {
            backgroundImage:
                'radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))',
        }),
    },
}));

export default FormContainer;
