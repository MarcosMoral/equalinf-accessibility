// src/components/processpage/elements/documents/LinkDocEvi.jsx
import * as React from 'react';
import { useState, useEffect } from 'react';
import DocumentService from '../../../service/DocumentService';
import EvidenceService from '../../../service/EvidenceService';

// Material-UI components
import { Box, Button, Typography, Paper } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { esES } from '@mui/x-data-grid/locales';
import Grid from '@mui/material/Grid2';

// Styled components for the search bar
import { styled, alpha } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';

import { useDatabase } from '../../../../context/DatabaseContext';

// Styled components for the search bar
const Search = styled('div')(({ theme }) => ({
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.common.black, 0.10),
    '&:hover': {
        backgroundColor: alpha(theme.palette.common.black, 0.20),
    },
    marginRight: theme.spacing(2),
    marginLeft: 0,
    width: '100%',
    [theme.breakpoints.up('sm')]: {
        width: '100%',
    },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: 'inherit',
    '& .MuiInputBase-input': {
        padding: theme.spacing(1, 1, 1, 0),
        // vertical padding + font size from searchIcon
        paddingLeft: `calc(1em + ${theme.spacing(4)})`,
        transition: theme.transitions.create('width'),
        width: '100%',
        [theme.breakpoints.up('md')]: {
            width: '100%',
        },
    },
}));
// End of styled components for the search bar

function LinkDocEvi({ processName, processCoding, handleCloseModal, linkDocEviToProcess, linked_documents, linked_evidences }) {
    const { databaseName } = useDatabase();

    const [documents, setDocuments] = useState([]);
    const [filteredDocuments, setFilteredDocuments] = useState([]);
    const [evidences, setEvidences] = useState([]);
    const [filteredEvidences, setFilteredEvidences] = useState([]);
    const [name, setName] = useState('')  // Valor del input de búsqueda

    const [selectedDocuments, setSelectedDocuments] = useState([]);
    const [selectedEvidences, setSelectedEvidences] = useState([]);

    // Función para normalizar cadenas (eliminar acentos, convertir a minúsculas, etc.)
    const normalizeString = (str) => {
        return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    };

    const handleInputChange = async (e) => {
        const name = e.target.value;
        setName(name);

        if (name) {
            const normalizedName = normalizeString(name);  // Normalizar el valor del input

            // Filtrar los documentos utilizando el campo serializedInfo, normalizando ambos lados
            const filteredDocuments = documents.filter((documentObj) =>
                normalizeString(documentObj.serializedInfo).includes(normalizedName)
            );

            // Filtrar las evidencias utilizando el campo serializedInfo, normalizando ambos lados
            const filteredEvidences = evidences.filter((evidenceObj) =>
                normalizeString(evidenceObj.serializedInfo).includes(normalizedName)
            );

            // Actualizar los estados de los documentos y las evidencias filtradas por separado
            setFilteredDocuments(filteredDocuments);
            setFilteredEvidences(filteredEvidences);
        } else {
            // Si el campo de búsqueda está vacío, restaurar las listas completas por separado
            setFilteredDocuments(documents);
            setFilteredEvidences(evidences);
        }
    };

    const fetchDocuments = async () => {
        try {
            const token = localStorage.getItem('token');
            
            const response = await DocumentService.getAllDocuments(databaseName, token);

            const documents = response.documentList.filter((doc) => doc.process.coding !== processCoding);

            const documentsWithSerializedInfo = documents.map((document) => {
                let serializedInfo = '';
                serializedInfo += 'Documento de referencia';
                serializedInfo += document.coding || '';
                serializedInfo += document.document_name || '';
                serializedInfo += document.description || '';
                return {
                    ...document,
                    serializedInfo,
                };
            });
            setDocuments(documentsWithSerializedInfo);
            setFilteredDocuments(documentsWithSerializedInfo);
        } catch (error) {
            console.error('Error fetching document:', error);
        }
    };

    const fetchEvidences = async () => {
        try {
            const token = localStorage.getItem('token');
            
            const response = await EvidenceService.getAllEvidences(databaseName, token);

            const evidences = response.evidenceList.filter((evi) => evi.process.coding !== processCoding);

            const evidencesWithSerializedInfo = evidences.map((evidence) => {
                let serializedInfo = '';
                serializedInfo += 'Evidencia';
                serializedInfo += evidence.coding || '';
                serializedInfo += evidence.evidence_name || '';
                serializedInfo += evidence.description || '';
                return {
                    ...evidence,
                    serializedInfo,
                };
            });
            setEvidences(evidencesWithSerializedInfo);
            setFilteredEvidences(evidencesWithSerializedInfo);
        } catch (error) {
            console.error('Error fetching evidence:', error);
        }
    };


    useEffect(() => {
        fetchDocuments();
        fetchEvidences();
    }, []);

    const documentColumns = [
        {
            field: 'type',
            headerName: (
                <div style={{ whiteSpace: 'pre-line' }}>
                    Tipo de{'\n'}documento
                </div>
            ),
            flex: 1, minWidth: 180,
            sortable: false
        },
        { field: 'coding', headerName: 'Codificación', sortable: false, flex: 1, minWidth: 132 },
        { field: 'name', headerName: 'Nombre', sortable: false, flex: 1, minWidth: 430 },
        { field: 'description', headerName: 'Descripción', sortable: false, flex: 1, minWidth: 130 },
    ];

    const evidenceColumns = [
        {
            field: 'type',
            headerName: (
                <div style={{ whiteSpace: 'pre-line' }}>
                    Tipo de{'\n'}documento
                </div>
            ),
            flex: 1, minWidth: 180,
            sortable: false
        },
        { field: 'coding', headerName: 'Codificación', sortable: false, flex: 1, minWidth: 132 },
        { field: 'name', headerName: 'Nombre', sortable: false, flex: 1, minWidth: 430 },
        { field: 'description', headerName: 'Descripción', sortable: false, flex: 1, minWidth: 130 },
    ];

    const documentRows = filteredDocuments.map((doc) => ({
        id: doc.id,
        type: 'Documento de referencia',
        coding: doc.coding,
        name: doc.document_name,
        description: doc.description,
    }));

    const evidenceRows = filteredEvidences.map((evi) => ({
        id: evi.id,
        type: 'Evidencia',
        coding: evi.coding,
        name: evi.evidence_name,
        description: evi.description,
    }));

    const paginationModel = { page: 0, pageSize: 2 };

    const handleSubmit = (e) => {
        e.preventDefault();
        linkDocEviToProcess(selectedDocuments, selectedEvidences);
        handleCloseModal(true);
    };

    const handleDocumentSelection = (selectedIds) => {
        const selectedDocs = documents.filter((doc) => selectedIds.includes(doc.id));
        setSelectedDocuments(selectedDocs);
    };

    const handleEvidenceSelection = (selectedIds) => {
        const selectedEvids = evidences.filter((evi) => selectedIds.includes(evi.id));
        setSelectedEvidences(selectedEvids);
    };

    return (
        <Grid container spacing={2}>
            <Grid size={80}>
                <Box display="flex" justifyContent="center">
                    <Typography variant="h4" textAlign="center" gutterBottom>Vincular documentos de referencia o evidencias al Proceso</Typography>

                </Box>
                <Typography
                    component="h1"
                    variant="h4"
                    textAlign="center"
                    sx={{
                        width: '100%',
                        fontSize: 'clamp(2rem, 10vw, 2.15rem)',
                        whiteSpace: 'nowrap',        // Evita que el texto se divida en varias líneas
                        overflow: 'hidden',          // Oculta el texto que se desborda
                        textOverflow: 'ellipsis'     // Aplica el efecto de elipsis ("...")
                    }}
                >
                    {`(${processCoding}) ${processName}`}
                </Typography>
            </Grid>

            <Grid size={80}>
                <Search>
                    <SearchIconWrapper>
                        <SearchIcon />
                    </SearchIconWrapper>
                    <StyledInputBase
                        placeholder="Buscar documentos o evidencias..."
                        inputProps={{ 'aria-label': 'buscar' }}
                        value={name}
                        onChange={handleInputChange}
                        fullWidth
                    />
                </Search>
            </Grid>

            <Grid size={80}>
                <Typography variant="h6" gutterBottom>Documentos de referencia</Typography>
                {documentRows.length > 0 ? (
                    <Paper sx={{ width: '100%', mb: 2 }}>
                        <DataGrid
                            autoHeight
                            localeText={esES.components.MuiDataGrid.defaultProps.localeText}
                            rows={documentRows}
                            columns={documentColumns}
                            pageSizeOptions={[2]}
                            initialState={{ pagination: { paginationModel } }}
                            checkboxSelection
                            onRowSelectionModelChange={handleDocumentSelection}
                            keepNonExistentRowsSelected
                            isRowSelectable={(row) => !linked_documents.some((doc) => doc.id === row.id)}
                        />
                    </Paper>
                ) : (
                    <Typography variant="body1" gutterBottom>No se encontraron documentos</Typography>
                )}
            </Grid>

            <Grid size={80}>
                <Typography variant="h6" gutterBottom>Evidencias</Typography>
                {evidenceRows.length > 0 ? (
                    <Paper sx={{ width: '100%' }}>
                        <DataGrid
                            autoHeight
                            localeText={esES.components.MuiDataGrid.defaultProps.localeText}
                            rows={evidenceRows}
                            columns={evidenceColumns}
                            pageSizeOptions={[2]}
                            initialState={{ pagination: { paginationModel } }}
                            checkboxSelection
                            onRowSelectionModelChange={handleEvidenceSelection}
                            keepNonExistentRowsSelected
                            isRowSelectable={(row) => !linked_evidences.some((evi) => evi.id === row.id)}
                        />
                    </Paper>
                ) : (
                    <Typography variant="body1" gutterBottom>No se encontraron evidencias</Typography>
                )}
            </Grid>

            <Grid size={80}>
                <Button
                    variant="contained"
                    onClick={handleSubmit}
                    fullWidth
                >
                    <Typography variant="button">Vincular documentos/evidencias</Typography>
                </Button>
            </Grid>
        </Grid>
    );
}

export default LinkDocEvi;