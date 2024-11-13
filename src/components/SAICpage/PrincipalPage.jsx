// components/UserManagementPage.js
import React, { useState, useEffect } from 'react';

import SAICService from '../service/SAICService';

import Grid from '@mui/material/Grid2';

//Imports for the search bar
import { styled, alpha } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';

import { useNavigate } from 'react-router-dom';
import { DataGrid } from '@mui/x-data-grid';

//Icons
import DeleteForeverOutlinedIcon from '@mui/icons-material/DeleteForeverOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';

import { List, Stack, Box, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, Paper } from '@mui/material';

import { IconButton, Modal } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

import AddSAIC from './AddSAIC';

function PrincipalPage() {
    const [SAICs, setSAICs] = useState([]);

    const [saicList, setSaicList] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {
        fetchSAICs();
    }, []);

    const fetchSAICs = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await SAICService.getAllDatabases(token);
    
            // Filter the database names to include only those starting with "pac_db_"
            const filteredDatabases = response.databaseName.filter((name) =>
                //name.startsWith("pac_db_")
                name.startsWith("pac_db")
            );
    
            // Store the filtered data in the state
            setSAICs(filteredDatabases);
        } catch (error) {
            console.error('Error fetching SAICs:', error);
        }
    };
    

    const [openModal, setOpenModal] = useState(false);

    const handleOpenModal = () => {
        setOpenModal(true);
    };

    const handleCloseModal = (imAdd) => {
        let confirmClose = true;
        if (!imAdd) confirmClose = window.confirm('¿Seguro que quieres cerrar? No se guardarán los cambios.');
        if (confirmClose) setOpenModal(false);
    };

    const addSAIC = (newSAIC) => {
        setSaicList((prevSAICs) => [...prevSAICs, newSAIC]);
    };

    const columns = [
        { field: 'name', headerName: 'Nombre' },
    ];

    const rows = SAICs.map((saics, index) => {
        return {
            id: index, // Unique ID based on the index of the array
            name: saics,
        };
    });
    


    const paginationModel = { page: 0, pageSize: 5 };

    // End of DataGrid columns and rows

    return (

        <Grid container spacing={2} size={8}>
            <Grid size={80}>
                <Box display="flex" justifyContent="center">
                    <Typography variant="h4" gutterBottom>Gestión de SAICs</Typography>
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
                    <AddSAIC handleCloseModal={handleCloseModal} addSAIC={addSAIC}/>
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


            {Array.isArray(SAICs) && SAICs.length > 0 ? (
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
                >
                    <Typography variant="button">Crear SAICs</Typography>
                </Button>
            </Grid>
        </Grid>
    );
}

export default PrincipalPage;