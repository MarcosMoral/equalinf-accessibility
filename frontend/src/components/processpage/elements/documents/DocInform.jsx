import * as React from 'react';

// imports for styled components
import { TextField, Box, Typography, FormControl } from '@mui/material';
import Grid from '@mui/material/Grid2';

function DocInform({ processName, processCoding, doc }) {
    return (
        <Grid container spacing={2}>
            <Typography
                component="h1"
                variant="h4"
                textAlign="center"
                sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}

            >
                Documento de Referencia del Proceso
            </Typography>
            <Typography
                component="h1"
                variant="h4"
                textAlign="center"
                sx={{
                    width: '100%',
                    fontSize: 'clamp(2rem, 10vw, 2.15rem)',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                }}
            >
                {`(${processCoding}) ${processName}`}
            </Typography>
            <Box
                component="form"
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    width: '100%',
                    gap: 2,
                }}
            >
                <FormControl>
                    <TextField
                        required
                        id="type"
                        name="type"
                        label="Tipo de Documento"
                        fullWidth
                        disabled
                        value={doc.type}
                    />
                </FormControl>
                {doc.type === 'Documento' && (
                    <FormControl>
                        <TextField
                            required
                            id="coding"
                            name="coding"
                            label="Codificación"
                            type="text"
                            value={doc.coding}
                            disabled
                        />
                    </FormControl>
                )}
                <FormControl>
                    <TextField
                        required
                        fullWidth
                        id="document_name"
                        name="document_name"
                        label="Nombre del Documento de Referencia"
                        variant="outlined"
                        value={doc.document_name}
                        disabled
                    />
                </FormControl>
                <FormControl>
                    <TextField
                        fullWidth
                        id="description"
                        name="description"
                        label="Descripción del Documento de Referencia"
                        variant="outlined"
                        multiline
                        rows={4}
                        value={doc.description}
                        disabled
                    />
                </FormControl>
                <FormControl>
                    <TextField
                        required
                        id="unit"
                        name="unit"
                        label="Responsable de actualización"
                        fullWidth
                        value={doc.responsible_update.unit_name}
                        disabled
                    />
                </FormControl>
            </Box>
        </Grid>
    );
}

export default DocInform;