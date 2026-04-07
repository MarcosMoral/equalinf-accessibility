// src/components/common/Authorship.jsx
import CssBaseline from '@mui/material/CssBaseline';
import { Typography } from "@mui/material";
import Card from './ResponsiveCard';
import FormContainer from './FormContainer';

function Authorship() {
    return (
        <div className="Authorship-page-container">
            <CssBaseline enableColorScheme />
            <FormContainer direction="column" justifyContent="space-between">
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
            </FormContainer>
        </div>
    );
}

export default Authorship;
