import { Typography } from "@mui/material";


function EvidenceReport() {

    const evidenceData = JSON.parse(sessionStorage.getItem('evidenceData'));

    return (
        <div>
            <Typography
                component="h1"
                variant="h4"
                textAlign="center"
                sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
                gutterBottom
            >
                Evidencia
            </Typography>
            <Typography variant="body1" gutterBottom><strong>Nombre:</strong> {evidenceData?.evidence_name || '-'}</Typography>
            <Typography variant="body1" gutterBottom><strong>Código:</strong> {evidenceData?.coding || '-'}</Typography>
            <Typography variant="body1" gutterBottom><strong>Descripción:</strong> {evidenceData?.description || '-'}</Typography>
            <Typography variant="body1" gutterBottom><strong>Pertenece al proceso:</strong> {evidenceData?.process.process_name || '-'}</Typography>
        </div>
    );
}

export default EvidenceReport;