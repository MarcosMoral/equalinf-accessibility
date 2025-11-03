// src/components/common/Authorship.jsx
import CssBaseline from '@mui/material/CssBaseline';
import Stack from '@mui/material/Stack';
import MuiCard from '@mui/material/Card';
import { styled } from '@mui/material/styles';
import { Typography } from "@mui/material";

const Container = styled(Stack)(({ theme }) => ({
    padding: 20,
    marginTop: '10vh',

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

const Card = styled(MuiCard)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    alignSelf: 'center',
    width: '640px',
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

function Authorship() {
    return (
        <div className="Authorship-page-container">
            <CssBaseline enableColorScheme />
            <Container direction="column" justifyContent="space-between">
                <Card variant="outlined">
                    <Typography
                        component="h1"
                        variant="h4"
                        textAlign="center"
                        sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
                        gutterBottom
                    >
                        Autores
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        Liderazgo de Proyecto:
                    </Typography>
                    <Typography variant="body1" gutterBottom sx={{ ml: 4 }}>
                        Cristian Moral Martos
                    </Typography>
                    <Typography variant="body1" gutterBottom sx={{ ml: 4 }}>
                        Araceli Jimenez Dominguez
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        Liderazgo de Desarrollo:
                    </Typography>
                    <Typography variant="body1" gutterBottom sx={{ ml: 4 }}>
                        Jose María Barambones Ramirez
                    </Typography>
                    <Typography variant="body1" gutterBottom sx={{ ml: 4 }}>
                        Concepcion Real Pinardo
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        Desarrollo y Mantenimiento:
                    </Typography>
                    <Typography variant="body1" gutterBottom sx={{ ml: 4 }}>
                        Shaowei Weng
                    </Typography>
                    <Typography variant="body1" gutterBottom sx={{ ml: 4 }}>
                        Marcos Morales García
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        TFGs:
                    </Typography>
                </Card>
            </Container>
        </div>
    );
}

export default Authorship;
