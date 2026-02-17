import * as React from 'react';

// imports for styled components
import { TextField, Box, Typography, FormControl } from '@mui/material';
import Grid from '@mui/material/Grid2';

function EviInform({ processName, processCoding, evi }) {

    return (
        <Grid container spacing={2}>
            <Typography
                component="h1"
                variant="h4"
                textAlign="center"
                sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
            >
                Evidencia del Proceso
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
                        id="coding"
                        name="coding"
                        label="Codificación"
                        type="text"
                        value={evi.coding}
                        disabled
                    />
                </FormControl>
                <FormControl>
                    <TextField
                        required
                        fullWidth
                        id="evidence_name"
                        name="evidence_name"
                        label="Nombre de la Evidencia"
                        variant="outlined"
                        value={evi.evidence_name}
                        disabled
                    />
                </FormControl>
                <FormControl>
                    <TextField
                        fullWidth
                        id="description"
                        name="description"
                        label="Descripción de la Evidencia"
                        variant="outlined"
                        multiline
                        rows={4}
                        value={evi.description}
                        disabled
                    />
                </FormControl>
            </Box>
        </Grid>
    );
}

export default EviInform;