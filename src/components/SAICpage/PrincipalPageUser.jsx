// src/components/PrincipalPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDatabase } from '../../context/DatabaseContext';
import SAICService from '../service/SAICService';
// imports for styled components
import { Box, Typography, Paper } from '@mui/material';
import Grid from '@mui/material/Grid2';

//Icons
import Visibility from '@mui/icons-material/Visibility';
import { IconButton } from '@mui/material';

//DataGrid
import Tooltip from '@mui/material/Tooltip';
import { DataGrid } from '@mui/x-data-grid';
import { esES } from '@mui/x-data-grid/locales';



function PrincipalPage() {
    const { setDatabaseName } = useDatabase();
    const navigate = useNavigate();
    const [databasesDeployed, setDatabasesDeployed] = useState([]);
    const [databasesClosed, setDatabasesClosed] = useState([]);

    useEffect(() => {
        setDatabaseName(null);
        localStorage.removeItem('state')
        fetchSAICsUser();
    }, []);

    const fetchSAICsUser = async () => {
        try {
            const token = localStorage.getItem('token');
            const responseD = await SAICService.getAllDatabasesDeployed(token);
            setDatabasesDeployed(responseD.dataBaseList);
            const responseC = await SAICService.getAllDatabasesClosed(token);
            setDatabasesClosed(responseC.dataBaseList);
        } catch (error) {
            console.error('Error fetching databases:', error);
        }
    };

    const navigateInstance = async (databaseName, state) => {
        localStorage.setItem('state', state);
        setDatabaseName(databaseName);
        navigate('/user/process-instance');
    };

    const columnsDeployed = [
        {
            field: 'annualAcademicYear', flex: 1, minWidth: 147, sortable: false,
            headerName: (
                <div style={{ whiteSpace: 'pre-line' }}>
                    Año Académico{'\n'}del SAIC
                </div>
            ),
        },
        {
            field: 'version', headerName: 'Version', flex: 1, minWidth: 80, sortable: false,
        },
        {
            field: 'nStrategicsProcesses', flex: 1, minWidth: 120, sortable: false,
            headerName: (
                <div style={{ whiteSpace: 'pre-line' }}>
                    Procesos{'\n'}Estratégicos
                </div>
            ),
        },
        {
            field: 'nKeysProcesses', flex: 1, minWidth: 100, sortable: false,
            headerName: (
                <div style={{ whiteSpace: 'pre-line' }}>
                    Procesos{'\n'}Claves
                </div>
            )
        },
        {
            field: 'nSupportsProcesses', flex: 1, minWidth: 113, sortable: false,
            headerName: (
                <div style={{ whiteSpace: 'pre-line' }}>
                    Procesos{'\n'}de Soporte
                </div>
            )
        },
        {
            field: 'nDocuments', flex: 1, minWidth: 127, sortable: false,
            headerName: (
                <div style={{ whiteSpace: 'pre-line' }}>
                    Documentos{'\n'}de referencia
                </div>
            )
        },
        { field: 'nEvidences', headerName: 'Evidencias', sortable: false, flex: 1, minWidth: 100 },
        { field: 'nIndicators', headerName: 'Indicadores', sortable: false, flex: 1, minWidth: 100 },
        { field: 'state', headerName: 'Estado', sortable: false, flex: 1, minWidth: 100 },
        {
            field: 'actions',
            headerName: 'Acciones',
            sortable: false,
            flex: 1, minWidth: 190,
            renderCell: (params) => (
                <Tooltip title="Procesos" arrow>
                    <IconButton
                        onClick={() => navigateInstance(params.row.databaseName, params.row.state)}
                        style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                    >
                        <Visibility />
                    </IconButton>
                </Tooltip>
            )
        }
    ];

    const rowsDeployed = databasesDeployed.map((db, index) => {
        return {
            id: index,
            databaseName: db.databaseName,
            annualAcademicYear: db.databaseName.match(/(\d{4}_\d{4})$/)[0],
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

    const columnsClosed = [
        {
            field: 'annualAcademicYear', flex: 1, minWidth: 147, sortable: false,
            headerName: (
                <div style={{ whiteSpace: 'pre-line' }}>
                    Año Académico{'\n'}del SAIC
                </div>
            ),
        },
        {
            field: 'version', headerName: 'Version', flex: 1, minWidth: 80, sortable: false,
        },
        {
            field: 'nStrategicsProcesses', flex: 1, minWidth: 120, sortable: false,
            headerName: (
                <div style={{ whiteSpace: 'pre-line' }}>
                    Procesos{'\n'}Estratégicos
                </div>
            ),
        },
        {
            field: 'nKeysProcesses', flex: 1, minWidth: 100, sortable: false,
            headerName: (
                <div style={{ whiteSpace: 'pre-line' }}>
                    Procesos{'\n'}Claves
                </div>
            )
        },
        {
            field: 'nSupportsProcesses', flex: 1, minWidth: 113, sortable: false,
            headerName: (
                <div style={{ whiteSpace: 'pre-line' }}>
                    Procesos{'\n'}de Soporte
                </div>
            )
        },
        {
            field: 'nDocuments', flex: 1, minWidth: 127, sortable: false,
            headerName: (
                <div style={{ whiteSpace: 'pre-line' }}>
                    Documentos{'\n'}de referencia
                </div>
            )
        },
        { field: 'nEvidences', headerName: 'Evidencias', sortable: false, flex: 1, minWidth: 100 },
        { field: 'nIndicators', headerName: 'Indicadores', sortable: false, flex: 1, minWidth: 100 },
        { field: 'state', headerName: 'Estado', sortable: false, flex: 1, minWidth: 100 },
        {
            field: 'actions',
            headerName: 'Acciones',
            sortable: false,
            flex: 1, minWidth: 190,
            renderCell: (params) => (

                <Tooltip title="Procesos" arrow>
                    <IconButton
                        onClick={() => navigateInstance(params.row.databaseName, params.row.state)}
                        style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                    >
                        <Visibility />
                    </IconButton>
                </Tooltip>
            )
        }
    ];

    const rowsClosed = databasesClosed.map((db, index) => {
        return {
            id: index,
            databaseName: db.databaseName,
            annualAcademicYear: db.databaseName.match(/(\d{4}_\d{4})$/)[0],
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

    const paginationModel = { page: 0, pageSize: 25 };

    // End of DataGrid columns and rows

    return (

        <Grid container spacing={2} size={12}>

            <Grid size={80}>
                <Box display="flex" justifyContent="center">
                    <Typography variant="h4" gutterBottom>SAICs</Typography>
                </Box>
            </Grid>
            <Grid size={80}>
                <Box display="flex" justifyContent="left">
                    <Typography variant="h6" gutterBottom>SAICs En curso</Typography>
                </Box>
            </Grid>
            {Array.isArray(databasesDeployed) && databasesDeployed.length > 0 ? (
                <Paper sx={{ width: '100%' }}>
                    <DataGrid
                        autoHeight
                        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
                        rows={rowsDeployed}
                        columns={columnsDeployed}
                        initialState={{ pagination: { paginationModel } }}
                        pageSizeOptions={[25, 50, 100]}
                    />
                </Paper>
            ) : (
                <Typography variant="body1" gutterBottom>
                    SAICs En curso no encontrados
                </Typography>
            )}
            <Grid size={80}>
                <Box display="flex" justifyContent="left">
                    <Typography variant="h6" gutterBottom>SAICs Cerrados</Typography>
                </Box>
            </Grid>

            {Array.isArray(databasesClosed) && databasesClosed.length > 0 ? (
                <Paper sx={{ width: '100%' }}>
                    <DataGrid
                        autoHeight
                        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
                        rows={rowsClosed}
                        columns={columnsClosed}
                        initialState={{ pagination: { paginationModel } }}
                        pageSizeOptions={[25, 50, 100]}
                    />
                </Paper>
            ) : (
                <Typography variant="body1" gutterBottom>
                    SAICs Cerrados no encontrados
                </Typography>
            )}
        </Grid>
    );
}

export default PrincipalPage;