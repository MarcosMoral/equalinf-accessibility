import * as React from 'react';
import { useState, useEffect } from 'react';

// imports for styled components
import { TextField, Box, Typography, FormControl } from '@mui/material';
import Grid from '@mui/material/Grid2';

// imports for radio components
import { Radio, RadioGroup, FormControlLabel, FormLabel } from '@mui/material';

// imports for checkboxe components
import { Checkbox } from '@mui/material';

function IndInform({ indGroupName, indGroupCoding, indicator }) {

    const [num, periodText] = indicator.period.split(' ');
    const [standOp, setStandOp] = useState('');
    const [numStand, setNumStand] = useState('');

    useEffect(() => {
        console.log('tipo:', indicator.type);
        if (indicator.type === 'Booleano') {
            setStandOp(indicator.standard);
        } else {
            const [standRelation, standValue] = indicator.standard.split(' ');
            setStandOp(standRelation);
            setNumStand(standValue);
        }
    }, [indicator]);

    return (
        <Grid container spacing={2}>
            <Typography
                component="h1"
                variant="h4"
                textAlign="center"
                sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
            >
                Indicador del Grupo de Indicadores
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
                {`(${indGroupCoding})) ${indGroupName}`}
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
                        value={indicator.coding}
                        disabled
                    />
                </FormControl>
                <FormControl>
                    <TextField
                        required
                        fullWidth
                        id="indicator_name"
                        name="indicator_name"
                        label="Nombre del Indicador"
                        variant="outlined"
                        value={indicator.indicator_name}
                        disabled
                    />
                </FormControl>
                <FormControl>
                    <TextField
                        fullWidth
                        id="description"
                        name="description"
                        label="Descripción del Indicador"
                        variant="outlined"
                        multiline
                        rows={4}
                        value={indicator.description}
                        disabled
                    />
                </FormControl>
                <FormControl>
                    <TextField
                        required
                        fullWidth
                        id="calc_method"
                        name="calc_method"
                        label="Forma de cálculo"
                        variant="outlined"
                        value={indicator.calc_method}
                        disabled
                    />
                </FormControl>
                <FormControl>
                    <Box display="flex" alignItems="center">
                        <Typography
                            sx={{ whiteSpace: 'nowrap' }}
                        >
                            Periodicidad: Cada
                        </Typography>
                        <TextField style={{ marginLeft: '8px' }}
                            required
                            id="numPeriod"
                            name="numPeriod"
                            label="Número de veces"
                            type="number"
                            value={num}
                            sx={{ width: '28%' }}
                            disabled
                        />
                        <TextField
                            style={{ marginLeft: '8px' }}
                            required
                            id="periodOp"
                            name="periodOp"
                            label="Frecuencia"
                            sx={{ width: '28%' }}
                            fullWidth
                            value={periodText}
                            disabled
                        />
                    </Box>
                </FormControl>
                <FormControl>
                    <FormLabel id="type">Tipo de Indicador</FormLabel>
                    <RadioGroup
                        aria-labelledby="type"
                        name="type"
                        value={indicator.type}
                        disabled
                    >
                        <FormControlLabel value="Numérico" control={<Radio />} label="Numérico (entero o decimal)" />
                        <FormControlLabel value="Porcentaje" control={<Radio />} label="Porcentaje (entre 0% y 100%)" />
                        <FormControlLabel value="Booleano" control={<Radio />} label="Booleano (sí/no)" />
                        <FormControlLabel value="Texto plano" control={<Radio />} label="Texto plano (sin formato)" />
                    </RadioGroup>
                </FormControl>
                {(indicator.type !== '' && indicator.type !== 'Texto plano') && (
                    <FormControl>
                        <Box display="flex" alignItems="center">
                            <Typography
                                sx={{ whiteSpace: 'nowrap' }}
                            >
                                Estándar:
                            </Typography>
                            {(indicator.type === 'Numérico' || indicator.type === 'Porcentaje') && (
                                <TextField
                                    style={{ marginLeft: '8px' }}
                                    required
                                    id="standOp"
                                    name="standOp"
                                    label="Relación"
                                    sx={{ width: '164px' }}
                                    value={standOp}
                                    disabled
                                />
                            )}
                            {(indicator.type === 'Booleano') && (
                                <TextField
                                    style={{ marginLeft: '8px' }}
                                    required
                                    id="standOp"
                                    name="standOp"
                                    label="Relación"
                                    sx={{ width: '164px' }}
                                    value={standOp}
                                    disabled
                                />
                            )}
                            {(indicator.type === 'Numérico' || indicator.type === 'Porcentaje') && (
                                <TextField style={{ marginLeft: '8px' }}
                                    required
                                    id="numStand"
                                    name="numStand"
                                    label="Valor"
                                    type="number"
                                    value={numStand}
                                    sx={{ width: '128px' }}
                                    disabled
                                />
                            )}
                        </Box>
                    </FormControl>
                )}
                <FormControl>
                    <FormLabel id="opcional">Opcionalidad</FormLabel>
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={indicator.optional}
                            />
                        }
                        label={"El indicador es opcional"}
                    />
                </FormControl>
            </Box>
        </Grid>
    );
}

export default IndInform;