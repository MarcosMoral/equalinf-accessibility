// src/components/PrincipalPage.jsx
import React, { useState, useEffect } from 'react';
import SAICService from '../service/SAICService';
import ChangeStatePage from './ChangeStatePage';
import AddSAIC from './AddSAIC';

// imports for styled components
import { Stack, Box, Button, Typography, Paper } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import Grid from '@mui/material/Grid2';

// imports for Icons and Modal
import { IconButton, Modal } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import Visibility from '@mui/icons-material/Visibility';

function PrincipalPage() {
    const [databases, setDatabases] = useState([]);

    const [checked, setChecked] = useState(true);

    const [countdbDeployed, setCountdbDeployed] = useState(0);

    useEffect(() => {
        localStorage.removeItem('databaseName')
        localStorage.removeItem('state')
        fetchSAICs();
    }, []);

    const fetchSAICs = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await SAICService.getAllDatabases(token);
            // Store the filtered data in the state
            setDatabases(response.dataBaseList);
            const currentYear = new Date().getFullYear().toString();
            const countMatches = response.dataBaseList.filter(db => db.databaseName.includes(currentYear)).length;
            const countdbOpens = response.dataBaseList.filter(db => db.state === 'Abierto').length;
            if (countMatches <= 1 && countdbOpens === 0) {
                setChecked(false);
            }
            setCountdbDeployed(response.dataBaseList.filter(db => db.state === 'Desplegado').length);
        } catch (error) {
            console.error('Error fetching databases:', error);
        }
    };

    const navigateSAIC = async (databaseName, state) => {
        const dbdata = { databaseName: databaseName };
        try {
            const token = localStorage.getItem('token');
            await SAICService.switchDatabase(dbdata, token);
            localStorage.setItem('state', state);
            localStorage.setItem('databaseName', databaseName);
            window.location.href = '/admin/process-management';
        } catch (error) {
            console.error('Error fetching databases:', error);
        }
    };
    const changeState = async (state, databaseName, id) => {
        console.log('cambiando estado');
        const dbdata = { databaseName: databaseName };
        if (state === 'Abierto') {
            try {
                const token = localStorage.getItem('token');
                await SAICService.changeToDeployed(dbdata, token);
                localStorage.setItem('state', 'Desplegado');
                window.location.reload();
            } catch (error) {
                console.error('Error changing databases.state:', error);
            }
        } else {
            if (databases[id - 1] && databases[id - 1].state === 'Desplegado') {
                alert('No puedes cerrar este SAIC porque el SAIC anterior está desplegado');
                return;
            }
            try {
                const token = localStorage.getItem('token');
                await SAICService.changeToClosed(dbdata, token);
                localStorage.setItem('state', 'Cerrado');
                window.location.reload();
            } catch (error) {
                console.error('Error changing databases.state:', error);
            }
        }
    };


    const columns = [
        {
            field: 'databaseName', width: 147, sortable: false,
            headerName: (
                <div style={{ whiteSpace: 'pre-line' }}>
                    Año Académico{'\n'}del SAIC
                </div>
            )
        },
        { field: 'version', headerName: 'Version', width: 80, sortable: false },
        {
            field: 'nStrategicsProcesses', width: 120, sortable: false,
            headerName: (
                <div style={{ whiteSpace: 'pre-line' }}>
                    Procesos{'\n'}Estratégicos
                </div>
            ),
        },
        {
            field: 'nKeysProcesses', width: 100, sortable: false,
            headerName: (
                <div style={{ whiteSpace: 'pre-line' }}>
                    Procesos{'\n'}Claves
                </div>
            )
        },
        {
            field: 'nSupportsProcesses', width: 113, sortable: false,
            headerName: (
                <div style={{ whiteSpace: 'pre-line' }}>
                    Procesos{'\n'}de Soporte
                </div>
            )
        },
        {
            field: 'nDocuments', width: 127, sortable: false,
            headerName: (
                <div style={{ whiteSpace: 'pre-line' }}>
                    Documentos{'\n'}de referencia
                </div>
            )
        },
        { field: 'nEvidences', headerName: 'Evidencias', sortable: false },
        { field: 'nIndicators', headerName: 'Indicadores', sortable: false },
        { field: 'state', headerName: 'Estado', sortable: false },
        {
            field: 'actions',
            headerName: 'Acciones',
            sortable: false,
            width: 190,
            renderCell: (params) => (
                <Stack direction="row" spacing={2}>
                    <IconButton
                        onClick={() => navigateSAIC(params.row.databaseName, params.row.state)}
                        style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                    >
                        <Visibility />
                    </IconButton>
                    <Button
                        variant="contained"
                        color="secondary"
                        //onClick={() => changeState(params.row.state, params.row.databaseName, params.row.id)}
                        onClick={() => handleClickOpen(params.row)}
                        disabled={params.row.state === 'Cerrado' || (params.row.state === 'Abierto' && countdbDeployed >= 2)}
                    >
                        {params.row.state === 'Abierto' ? 'Desplegar' : 'Cerrar'}
                    </Button>
                </Stack>
            )
        }
    ];

    const rows = databases.map((db, index) => {
        return {
            id: index,
            databaseName: db.databaseName,
            version: db.version,
            nStrategicsProcesses: db.nstrategicsProcesses,
            nKeysProcesses: db.nkeysProcesses,
            nSupportsProcesses: db.nsupportsProcesses,
            nDocuments: db.ndocuments,
            nEvidences: db.nevidences,
            nIndicators: db.nindicators,
            state: db.state
        };
    });

    const paginationModel = { page: 0, pageSize: 5 };

    // End of DataGrid columns and rows

    const [openModal, setOpenModal] = useState(false);
    const handleOpenModal = () => {
        setOpenModal(true);
    };
    const handleCloseModal = (imAdd) => {
        let confirmClose = true;
        if (!imAdd) confirmClose = window.confirm('¿Seguro que quieres cerrar? No se guardarán los cambios.');
        if (confirmClose) setOpenModal(false);
    };

    const [selectedRow, setSelectedRow] = useState(null);
    const [open, setOpen] = useState(false);
    const handleClickOpen = (row) => {
        console.log('row', row);
        setSelectedRow(row); // Guardar datos de la fila
        console.log('open');
        setOpen(true);       // Abrir el popup
    };
    const handleClose = () => {
        setOpen(false);
        setSelectedRow(null); // Limpiar selección al cerrar
        console.log('close');
    };
    const handleConfirm = () => {
        console.log('selectedRow', selectedRow);
        if (selectedRow) changeState(selectedRow.state, selectedRow.databaseName, selectedRow.id);
        setOpen(false); // Cerrar el popup después de confirmar
        console.log('confirm');
    };

    return (

        <Grid container spacing={2} size={8}>
            <Grid size={80}>
                <Box display="flex" justifyContent="center">
                    <Typography variant="h4" gutterBottom>Gestión de SAICs</Typography>
                    <ChangeStatePage open={open} handleClose={handleClose} handleConfirm={handleConfirm} />
                </Box>
            </Grid>

            <Modal
                id="popupAddDoc"
                open={openModal}
                onClose={() => { handleCloseModal(false) }}
                aria-labelledby="modal-title"
                aria-describedby="modal-description"
            >
                <Box
                    sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: 1000,
                        bgcolor: 'background.paper',
                        boxShadow: 24,
                        p: 4,
                        borderRadius: '10px'
                    }}
                >
                    <IconButton
                        aria-label="close"
                        onClick={() => { handleCloseModal(false) }}
                        sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                        }}
                    >
                        <CloseIcon />
                    </IconButton>
                    <AddSAIC handleCloseModal={handleCloseModal} databases={databases} />
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                        <Button
                            onClick={() => { handleCloseModal(false) }}
                            variant="outlined"
                        >
                            Cerrar
                        </Button>
                    </Box>
                </Box>
            </Modal>


            {Array.isArray(databases) && databases.length > 0 ? (
                <Paper sx={{ width: '100%' }}>
                    <DataGrid
                        rows={rows}
                        columns={columns}
                        initialState={{ pagination: { paginationModel } }}
                        pageSizeOptions={[5, 10, 20]}
                    />
                </Paper>
            ) : (
                <Typography variant="body1" gutterBottom>
                    SAICs no encontrados
                </Typography>
            )}

            <Grid size={80}>
                <Button
                    variant="contained"
                    onClick={handleOpenModal}
                    fullWidth
                    disabled={checked}
                >
                    <Typography variant="button">Crear SAIC</Typography>
                </Button>
            </Grid>
        </Grid>
    );
}

export default PrincipalPage;