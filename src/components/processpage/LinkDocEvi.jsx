import { useState, useEffect } from 'react';
import UserService from '../service/UserService';

import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import { Typography } from "@mui/material";
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl'

//
import * as React from 'react';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import FormLabel from '@mui/material/FormLabel';
//

import Grid from '@mui/material/Grid2';

function LinkDocEvi({ handleCloseModal, LinkDocEviToProcess }) {

    const [documents, setDocuments] = useState([]);
    const [evidences, setEvidences] = useState([]);

    const fetchDocuments = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await DocumentService.getAllDocuments(token);
            setDocuments(response.documentList);
        } catch (error) {
            console.error('Error fetching document:', error);
        }
    };

    const fetchEvidences = async () => {
        try {
          const token = localStorage.getItem('token');
          const response = await EvidenceService.getAllEvidences(token);
          setEvidences(response.evidenceList);
        } catch (error) {
          console.error('Error fetching evidence:', error);
        }
      };

    useEffect(() => {
        fetchDocuments();
        fetchEvidences();
    }, []);

    const columns = [
        { field: 'type', headerName: 'Tipo' },
        { field: 'coding', headerName: 'Codificación', width: 130 },
        { field: 'document_name', headerName: 'Nombre', sortable: false },
        { field: 'version', headerName: 'Versión', sortable: false },
        { field: 'approval_date', headerName: 'Fecha de aprobación', sortable: false },
        {
            field: 'n_documents',
            headerName: (
                <div style={{ whiteSpace: 'pre-line' }}>
                    Documentos{'\n'}de referencia
                </div>
            ),
            sortable: false,

            renderCell: (params) => (
                <span
                    onClick={() => handleClickOpenDocument(params.row.documents, params.row.linked_documents, params.row.linked_evidences)}
                    style={{ cursor: 'pointer', color: 'blue' }}
                >
                    {params.row.n_documents}
                </span>
            ),

        },
        {
            field: 'n_evidences',
            headerName: 'Evidencias',
            sortable: false,
            renderCell: (params) => (
                <span
                    onClick={() => handleClickOpenEvidence(params.row.evidences)}
                    style={{ cursor: 'pointer', color: 'blue' }}
                >
                    {params.row.n_evidences}
                </span>
            ),
        },
        {
            field: 'n_indicators',
            headerName: 'Indicadores',
            sortable: false,
            renderCell: (params) => (
                <span
                    onClick={() => handleClickOpenIndicator(params.row.indicators)}
                    style={{ cursor: 'pointer', color: 'blue' }}
                >
                    {params.row.n_indicators}
                </span>
            ),
        },
        { field: 'process_father', headerName: 'Proceso padre', sortable: false },
        {
            field: 'actions',
            headerName: 'Acciones',
            sortable: false,
            renderCell: (params) => (
                <>
                    <IconButton
                        onClick={() => navigateUpdate(params.row.id)}
                        style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                    >
                        <EditOutlinedIcon />
                    </IconButton>
                    <IconButton
                        onClick={() => deleteProcess(params.row.id)}
                        disable
                        style={{ backgroundColor: '#d32f2f', color: 'white', borderRadius: '50%' }}
                    >
                        <DeleteForeverOutlinedIcon />
                    </IconButton>
                </>
            )
        }
    ];

    const rows = filteredProcesses.map((process) => {

        const processDocuments = documents ? documents.filter((document) => document.process.id === process.id) : [];
        const processEvidences = evidences ? evidences.filter((evidence) => evidence.process.id === process.id) : [];
        const processIndicators = indicators ? indicators.filter((indicator) => indicator.process.id === process.id) : [];

        return {
            id: process.id,
            type: process.type,
            coding: process.coding,
            process_name: process.process_name,
            responsible_unit: process.responsible_unit,
            responsible_unit_name: process.responsible_unit.unit_name,
            version: process.version,
            approval_date: process.approval_date,
            n_documents: processDocuments.length + (process.linked_documents ? process.linked_documents.length : 0) + (process.linked_evidences ? process.linked_evidences.length : 0),
            documents: processDocuments,
            linked_documents: process.linked_documents,
            linked_evidences: process.linked_evidences,
            n_evidences: processEvidences.length,
            evidences: processEvidences,
            n_indicators: processIndicators.length,
            indicators: processIndicators,
            process_father: process.process_father ? process.process_father.process_name : '',
        };
    });


    const paginationModel = { page: 0, pageSize: 5 };

    return (
        <Grid container spacing={2} size={8}>
            <Grid size={80}>
                <Box display="flex" justifyContent="center">
                    <Typography variant="h4" gutterBottom>Vincular un documento de referencia</Typography>
                </Box>
            </Grid>

            <Grid size={80}>
                <Search>
                    <SearchIconWrapper>
                        <SearchIcon />
                    </SearchIconWrapper>
                    <StyledInputBase
                        placeholder="Buscar documentos de referencia o evidencias de otros procesos..."
                        inputProps={{ 'aria-label': 'buscar' }}
                        value={name}
                        onChange={handleInputChange}
                        fullWidth
                    />
                </Search>
            </Grid>

            {Array.isArray(filteredProcesses) && filteredProcesses.length > 0 ? (
                <Paper sx={{ width: '100%' }}>
                    <DataGrid
                        rows={rows}
                        columns={columns}
                        initialState={{ pagination: { paginationModel } }}
                        pageSizeOptions={[5, 10, 20]}
                        sx={{ border: 0 }}
                    />
                </Paper>
            ) : (
                <Typography variant="body1" gutterBottom>
                    Procesos no encontrados
                </Typography>
            )}

            <Grid size={80}>
                <Button
                    variant="contained"
                    onClick={navigateAddProcess}
                    fullWidth
                >
                    <Typography variant="button">Añadir Proceso/Subproceso</Typography>
                </Button>
            </Grid>
        </Grid>
    );
}

export default LinkDocEvi;