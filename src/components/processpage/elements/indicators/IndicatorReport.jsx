import { Typography } from "@mui/material";
import CssBaseline from '@mui/material/CssBaseline';
import Stack from '@mui/material/Stack';
import MuiCard from '@mui/material/Card';
import { styled } from '@mui/material/styles';

const SignInContainer = styled(Stack)(({ theme }) => ({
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
    width: '1200px',
    padding: theme.spacing(12),
    gap: theme.spacing(2),
    margin: 'auto',
    [theme.breakpoints.up('sm')]: {
        maxWidth: 'auto',
    },
    boxShadow:
        'hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px',
    ...theme.applyStyles('dark', {
        boxShadow:
            'hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px',
    }),
}));


function IndicatorReport() {

    const indicatorData = JSON.parse(sessionStorage.getItem('indicatorData'));

    return (
        <div>
            <CssBaseline enableColorScheme />
            <SignInContainer direction="column" justifyContent="space-between">
                <Card variant="outlined">
                    <Typography
                        component="h1"
                        variant="h4"
                        textAlign="center"
                        sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
                        gutterBottom
                    >
                        Indicador
                    </Typography>
                    <Typography variant="body1" gutterBottom><strong>Nombre:</strong> {indicatorData?.indicator_name || '-'}</Typography>
                    <Typography variant="body1" gutterBottom><strong>Código:</strong> {indicatorData?.coding || '-'}</Typography>
                    <Typography variant="body1" gutterBottom><strong>Descripción:</strong> {indicatorData?.description || '-'}</Typography>
                    <Typography variant="body1" gutterBottom><strong>Forma de cálculo:</strong> {indicatorData?.calc_method || '-'}</Typography>
                    <Typography variant="body1" gutterBottom><strong>Periodicidad: Cada</strong> {indicatorData?.period || '-'}</Typography>
                    <Typography variant="body1" gutterBottom><strong>Tipo de Indicador:</strong> {indicatorData?.type || '-'}</Typography>
                    <Typography variant="body1" gutterBottom><strong>Estándar:</strong> {indicatorData?.standard || '-'}</Typography>
                    <Typography variant="body1" gutterBottom><strong>Pertenece al grupo de indicadores:</strong> {indicatorData?.indicatorGroup.indicator_group_name || '-'}</Typography>
                    <Typography variant="body1" gutterBottom><strong>Origen de datos:</strong> {indicatorData?.indicatorGroup.origin.origin_name || '-'}</Typography>
                </Card>
            </SignInContainer>
        </div>
    );
}

export default IndicatorReport;