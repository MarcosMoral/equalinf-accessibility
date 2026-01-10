// src/components/PrincipalPage.jsx
import * as React from 'react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDatabase } from '../../context/DatabaseContext';
import SAICService from '../service/SAICService';
import ChangeStatePage from './ChangeStatePage';
import PurgePage from './PurgePage';
import AddSAIC from './AddSAIC';
// imports for styled components
import { Stack, Box, Button, Typography, Paper } from '@mui/material';
import Grid from '@mui/material/Grid2';

//Icons
import Visibility from '@mui/icons-material/Visibility';
import ClearIcon from '@mui/icons-material/Clear';
import { IconButton, Modal } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

//DataGrid
import { styled } from '@mui/material/styles';
import Tooltip, { tooltipClasses } from '@mui/material/Tooltip';
import { DataGrid, GridEditInputCell } from '@mui/x-data-grid';
import { esES } from '@mui/x-data-grid/locales';

//Popup de confirmación
import {
    Dialog, DialogTitle, DialogContentText, DialogContent, DialogActions,
    Snackbar, Alert
} from '@mui/material';

const StyledBox = styled('div')(({ theme }) => ({
    '& .MuiDataGrid-cell--editable': {
        backgroundColor: 'rgb(217 243 190)',
        '& .MuiInputBase-root': {
            height: '100%',
        },
        ...theme.applyStyles('dark', {
            backgroundColor: '#376331',
        }),
    },
    '& .Mui-error': {
        backgroundColor: 'rgb(126,10,15,0.1)',
        color: theme.palette.error.main,
        ...theme.applyStyles('dark', {
            backgroundColor: 'rgb(126,10,15,0)',
            color: '#ff4343',
        }),
    },
}));

const StyledTooltip = styled(({ className, ...props }) => (
    <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
    [`& .${tooltipClasses.tooltip}`]: {
        backgroundColor: theme.palette.error.main,
        color: theme.palette.error.contrastText,
    },
}));

function VersionEditInputCell(props) {
    const { error } = props;
    return (
        <StyledTooltip open={!!error} title={error}>
            <GridEditInputCell {...props} />
        </StyledTooltip>
    );
}

function renderEditVersion(params) {
    return <VersionEditInputCell {...params} />;
}

function PrincipalPage() {
    const { setDatabaseName } = useDatabase();
    const navigate = useNavigate();
    const [databases, setDatabases] = useState([]);
    const [snackbar, setSnackbar] = useState(null);
    const [dialogData, setDialogData] = useState(null);
    const [openModal, setOpenModal] = useState(false);
    const [selectedRow, setSelectedRow] = useState(null);
    const [open, setOpen] = useState(false); // For ChangeStatePage
    const [openP, setOpenP] = useState(false); // For PurgePage
    const [countdbDeployed, setCountdbDeployed] = useState(0);
    const [checked, setChecked] = useState(false);

    useEffect(() => {
        setDatabaseName(null);
        localStorage.removeItem('state');
        fetchSAICs();
    }, []);

    useEffect(() => {
        setCountdbDeployed(databases.filter(db => db.state === 'En curso').length);
        setChecked(databases.some(db => db.state === 'Abierto'));
    }, [databases]);

    const fetchSAICs = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await SAICService.getAllDatabases(token);
            setDatabases(response.dataBaseList || []);
        } catch (error) {
            console.error('Error fetching databases:', error);
            setSnackbar({ children: 'Error cargando SAICs', severity: 'error' });
        }
    };

    const navigateSAIC = async (databaseName, state) => {
        localStorage.setItem('state', state);
        setDatabaseName(databaseName);
        navigate('/admin/process-management');
    };

    const handleCloseSnackbar = () => setSnackbar(null);

    const computeMutation = (newRow, oldRow) => {
        if (newRow.version !== oldRow.version) {
            return `la version de '${oldRow.version}' a '${newRow.version}'`;
        }
        return null;
    };

    const handleProcessRowUpdate = (newRow, oldRow) => {
        return new Promise((resolve, reject) => {
            const mutation = computeMutation(newRow, oldRow);
            if (mutation) {
                setDialogData({ resolve, reject, newRow, oldRow, mutation });
            } else {
                resolve(oldRow);
            }
        });
    };

    const handleDialogCancel = () => {
        const { oldRow, resolve } = dialogData;
        resolve(oldRow); // Revertimos los cambios
        setDialogData(null);
    };

    const handleDialogConfirm = async () => {
        const { newRow, oldRow, resolve, reject } = dialogData;
        try {
            const token = localStorage.getItem('token');
            await SAICService.changeVersion({
                databaseName: newRow.databaseName,
                version: newRow.version,
            }, token);

            setDatabases((prevDatabases) =>
                prevDatabases.map((db) =>
                    db.databaseName === newRow.databaseName
                        ? { ...db, version: newRow.version }
                        : db
                )
            );
            setSnackbar({ children: 'Version actualizada correctamente', severity: 'success' });
            resolve(newRow);
        } catch (error) {
            console.error('Error updating version:', error);
            setSnackbar({ children: 'Error actualizando. Intentalo de nuevo', severity: 'error' });
            reject(oldRow);
        } finally {
            setDialogData(null);
        }
    };

    const validateVersion = (version) => {
        const versionRegex = /^(\d+\.)*\d+$/;
        return versionRegex.test(version);
    };

    const handleOpenModal = () => {
        setOpenModal(true);
    };

    const handleCloseModal = (imAdd) => {
        let confirmClose = true;
        if (!imAdd) confirmClose = window.confirm('¿Seguro que quieres cerrar? No se guardarán los cambios.');
        else fetchSAICs(); // Refresh if added
        if (confirmClose) setOpenModal(false);
    };

    const handleClickOpen = (row) => {
        setSelectedRow(row);
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setSelectedRow(null);
    };

    const changeState = async (state, databaseName, id) => {
        const dbdata = { databaseName: databaseName };
        const token = localStorage.getItem('token');
        await SAICService.changeToDeployed(dbdata, token);
        fetchSAICs();
    };

    const handleConfirm = async () => {
        if (selectedRow) {
            try {
                await changeState(selectedRow.state, selectedRow.databaseName, selectedRow.id);
            } catch (error) {
                console.error('Error cambiando estado:', error);
                setSnackbar({ children: 'Error cambiando estado', severity: 'error' });
            }
        }
        setOpen(false);
    };

    const closeSAIC = (row) => {
        localStorage.setItem('state', row.state);
        setDatabaseName(row.databaseName);
        navigate('/change-state-to-close');
    };

    const handleOpenPurge = (row) => {
        setSelectedRow(row);
        setOpenP(true);
    };

    const handleClosePurge = () => {
        setOpenP(false);
        setSelectedRow(null);
    };

    const purgeSAIC = async (state, databaseName) => {
        const dbdata = { databaseName: databaseName };
        const token = localStorage.getItem('token');
        await SAICService.purgeDatabase(dbdata, token);
        fetchSAICs();
    };

    const handleConfirmPurge = async () => {
        if (selectedRow) {
            try {
                await purgeSAIC(selectedRow.state, selectedRow.databaseName);
            } catch (error) {
                console.error('Error purgando SAIC:', error);
                setSnackbar({ children: 'Error purgando SAIC', severity: 'error' });
            }
        }
        setOpenP(false);
    };

    const columns = [
        {
            field: 'annualAcademicYear', flex: 1, minWidth: 147, sortable: false,
            headerName: (
                <div style={{ whiteSpace: 'pre-line' }}>
                    Año Académico{'\n'}del SAIC
                </div>
            ),
        },
        {
            field: 'version', headerName: 'Version', flex: 1, minWidth: 80, sortable: false, editable: true,
            preProcessEditCellProps: (params) => {
                const isValid = validateVersion(params.props.value);
                return { ...params.props, error: isValid ? null : "Formato de versión inválido. Use el formato X.Y.Z." };
            },
            renderEditCell: renderEditVersion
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
        {
            field: 'state',
            headerName: 'Estado',
            sortable: false,
            flex: 1,
            minWidth: 100,
            renderCell: (params) => {
                return params.value === 'En curso' ? 'Desplegado' : params.value;
            }
        },
        {
            field: 'actions',
            headerName: 'Acciones',
            sortable: false,
            flex: 1,
            minWidth: 260,
            renderCell: (params) => (
                <Stack direction="row" spacing={2}>
                    <Tooltip title="Acceder" arrow>
                        <IconButton
                            onClick={() => navigateSAIC(params.row.databaseName, params.row.state)}
                            style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                        >
                            <Visibility />
                        </IconButton>
                    </Tooltip>
                    {params.row.state === 'Abierto' && (
                        <Button
                            variant="contained"
                            onClick={() => handleClickOpen(params.row)}
                            disabled={(params.row.state === 'Abierto' && countdbDeployed >= 2)}
                        >
                            Desplegar
                        </Button>
                    )}
                    {params.row.state === 'En curso' && (
                        <Button
                            variant="contained"
                            onClick={() => closeSAIC(params.row)}
                            disabled={params.row.state === 'Cerrado'}
                        >
                            Cerrar
                        </Button>
                    )}
                    {params.row.state === 'Abierto' && (
                        <Tooltip title="Purgar" arrow>
                            <IconButton
                                onClick={() => handleOpenPurge(params.row)}
                                style={{ backgroundColor: '#d32f2f', color: 'white', borderRadius: '50%' }}
                            >
                                <ClearIcon />
                            </IconButton>
                        </Tooltip>
                    )}
                </Stack >
            )
        }
    ];

    const rows = databases.map((db, index) => {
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

    return (
        <Grid container spacing={2} size={12}>
            {dialogData && (
                <Dialog open={!!dialogData} onClose={handleDialogCancel}>
                    <DialogTitle>¿Confirmar cambio?</DialogTitle>
                    <DialogContent
                        sx={{
                            wordWrap: 'break-word',
                            boxSizing: 'border-box',
                            padding: '16px',
                            maxWidth: '100%',
                            overflowX: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 2,
                            width: '100%'
                        }}
                    >
                        <DialogContentText
                            sx={{
                                margin: '0',
                                wordBreak: 'break-word',
                                lineHeight: '1.5',
                            }}
                        >
                            {`¿Seguro que quieres cambiar ${dialogData.mutation}?`}
                        </DialogContentText>
                    </DialogContent>
                    <DialogActions sx={{ pb: 3, px: 3 }}>
                        <Button onClick={handleDialogCancel}>No</Button>
                        <Button onClick={handleDialogConfirm} variant="contained" type="submit" autoFocus>
                            Sí
                        </Button>
                    </DialogActions>
                </Dialog>
            )}

            {!!snackbar && (
                <Snackbar
                    open
                    autoHideDuration={6000}
                    onClose={handleCloseSnackbar}
                >
                    <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
                        {snackbar.children}
                    </Alert>
                </Snackbar>
            )}

            <Grid size={80}>
                <Box display="flex" justifyContent="center">
                    <Typography variant="h4" gutterBottom>Gestión de SAICs</Typography>
                    <ChangeStatePage open={open} handleClose={handleClose} handleConfirm={handleConfirm} selectedRow={selectedRow} />
                    <PurgePage openP={openP} handleClosePurge={handleClosePurge} handleConfirmPurge={handleConfirmPurge} selectedRow={selectedRow} />
                </Box>
            </Grid>

            <Modal
                id="popupAddSAIC"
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
                        borderRadius: '10px',
                        maxHeight: '90vh',
                        maxWidth: '90vw',
                        overflow: 'auto',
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
                    <StyledBox>
                        <DataGrid
                            autoHeight
                            localeText={esES.components.MuiDataGrid.defaultProps.localeText}
                            rows={rows}
                            columns={columns}
                            processRowUpdate={handleProcessRowUpdate}
                            isCellEditable={(params) => params.row.state === 'Abierto'}
                            initialState={{ pagination: { paginationModel } }}
                            pageSizeOptions={[25, 50, 100]}
                        />
                    </StyledBox>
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