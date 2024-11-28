import { Typography } from "@mui/material";


function DocumentReport() {

    const documentData = JSON.parse(sessionStorage.getItem('documentData'));

    return (
        <div>
            <Typography
                component="h1"
                variant="h4"
                textAlign="center"
                sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
                gutterBottom
            >
                Documento de referencia
            </Typography>
            <Typography variant="body1" gutterBottom><strong>Nombre:</strong> {documentData?.document_name || '-'}</Typography>
            <Typography variant="body1" gutterBottom><strong>Tipo:</strong> {documentData?.type || '-'}</Typography>
            <Typography variant="body1" gutterBottom><strong>Código:</strong> {documentData?.coding || '-'}</Typography>
            <Typography variant="body1" gutterBottom><strong>Descripción:</strong> {documentData?.description || '-'}</Typography>
            <Typography variant="body1" gutterBottom><strong>Responsable de actualización:</strong> {documentData?.responsible_update.unit_name || '-'}</Typography>
            <Typography variant="body1" gutterBottom><strong>Pertenece al proceso:</strong> {documentData?.process.process_name || '-'}</Typography>
        </div>
    );
}

export default DocumentReport;