import { Typography } from "@mui/material";


function IndicatorReport() {

    const indicatorData = JSON.parse(sessionStorage.getItem('indicatorData'));

    return (
        <div>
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
        </div>
    );
}

export default IndicatorReport;