import React from 'react';
import MuiCard from '@mui/material/Card';
import { styled } from '@mui/material/styles';

const ResponsiveCardBase = styled(MuiCard)(({ theme, maxWidthConfig }) => ({
    display: 'flex',
    flexDirection: 'column',
    alignSelf: 'center',
    width: '100%',
    maxWidth: '400px',
    padding: theme.spacing(4),
    gap: theme.spacing(2),
    margin: 'auto',
    [theme.breakpoints.up('sm')]: {
        maxWidth: maxWidthConfig || '800px',
        padding: theme.spacing(8),
    },
    [theme.breakpoints.up('md')]: {
        padding: theme.spacing(12),
    },
    boxShadow:
        'hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px',
    ...theme.applyStyles('dark', {
        boxShadow:
            'hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px',
    }),
}));

const ResponsiveCard = React.forwardRef(({ maxWidthConfig, ...props }, ref) => {
    return <ResponsiveCardBase ref={ref} maxWidthConfig={maxWidthConfig} {...props} />;
});

export default ResponsiveCard;
