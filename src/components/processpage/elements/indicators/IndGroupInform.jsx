import * as React from 'react';
// imports for styled components
import { TextField, Box, Typography, FormControl } from '@mui/material';
import Grid from '@mui/material/Grid2';

function IndGroupInform({ processName, processCoding, indicatorGroup }) {

    return (
        <Grid container spacing={2}>
            <Typography
                component="h1"
                variant="h4"
                textAlign="center"
                sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}

            >
                Grupo de Indicadores del Proceso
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
                        value={indicatorGroup.coding}
                        disabled
                    />
                </FormControl>
                <FormControl>
                    <TextField
                        required
                        fullWidth
                        id="indicator_group_name"
                        name="indicator_group_name"
                        label="Nombre del grupo"
                        variant="outlined"
                        value={indicatorGroup.indicator_group_name}
                        disabled
                    />
                </FormControl>
                <FormControl>
                    <TextField
                        required
                        id="origin"
                        name="origin"
                        label="Origen de datos"
                        fullWidth
                        value={indicatorGroup.origin.origin_name}
                        disabled
                    />
                </FormControl>
            </Box>
        </Grid>
    );
}

export default IndGroupInform;