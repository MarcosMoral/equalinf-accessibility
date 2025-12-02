import * as React from 'react';
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ProcessService from '../service/ProcessService';
import DocInform from './elements/documents/DocInform';
import EviInform from './elements/evidences/EviInform';
import IndInform from './elements/indicators/IndInform';
import IndGroupInform from './elements/indicators/IndGroupInform';

// imports for styled components
import { TextField, Box, Typography, Button, CssBaseline, Stack, FormControl, } from '@mui/material';
import MuiCard from '@mui/material/Card';
import { styled } from '@mui/material/styles';
// imports for icons
import { IconButton, Modal } from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import AddLinkIcon from '@mui/icons-material/AddLink';
import Visibility from '@mui/icons-material/Visibility';
import CloseIcon from '@mui/icons-material/Close';

import { useDatabase } from '../../context/DatabaseContext';

const SignInContainer = styled(Stack)(({ theme }) => ({
    padding: 20,
    marginTop: '8vh',

    '&::before': {
        content: '""',
        display: 'block',
        position: 'absolute',
        zIndex: -1,
        inset: 0,
        backgroundImage:
            'radial-gradient(ellipse at 50% 50%, hsl(210, 100%, 97%), hsl(0, 0%, 100%))',
        backgroundRepeat: 'no-repeat',
        ...theme.applyStyles('dark', {
            backgroundImage:
                'radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))',
        }),
    },
}));

const Card = styled(MuiCard)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    alignSelf: 'center',
    width: '800px',
    padding: theme.spacing(12),
    gap: theme.spacing(2),
    margin: 'auto',
    [theme.breakpoints.up('sm')]: {
        maxWidth: '800px',
    },
    boxShadow:
        'hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px',
    ...theme.applyStyles('dark', {
        boxShadow:
            'hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px',
    }),
}));

const initialData = {
    is_subprocess: false,
    process_father: null,
    type: '',
    coding: '',
    process_name: '',
    version: '',
    linked_documents: [],
    linked_evidences: [],
}

function ProcessInform() {
    const { databaseName } = useDatabase();
    const [processData, setProcessData] = useState(initialData);
    const { processId } = useParams();

    const [unit_name, setUnit_name] = useState('');
    const [date, setDate] = useState('');

    const [documents, setDocuments] = useState([]);
    const noDocumentsMessageText = processData.is_subprocess
        ? 'Este subproceso no tiene documentos de referencia asociados.'
        : 'Este proceso no tiene documentos de referencia asociados.';

    const [evidences, setEvidences] = useState([]);
    const noEvidencesMessageText = processData.is_subprocess
        ? 'Este subproceso no tiene evidencias asociados.'
        : 'Este proceso no tiene evidencias asociadas.';

    const noIndicatorsMessageText = processData.is_subprocess
        ? 'Este subproceso no tiene indicadores asociados.'
        : 'Este proceso no tiene indicadores asociados.';

    const [openModalDoc, setOpenModalDoc] = useState(false);

    const [doc, setDoc] = useState([]);
    const handleOpenModalDoc = (document) => {
        setDoc(document);
        setOpenModalDoc(true);
    };

    const handleCloseModalDoc = () => {
        setOpenModalDoc(false);
    };

    const [openModalEvi, setOpenModalEvi] = useState(false);
    const [evi, setEvi] = useState([]);

    const handleOpenModalEvi = (evi) => {
        setEvi(evi);
        setOpenModalEvi(true);
    };

    const handleCloseModalEvi = () => {
        setOpenModalEvi(false);
    };

    const [openModalIndGroup, setOpenModalIndGroup] = useState(false);
    const [indicatorGroups, setIndicatorGroups] = useState([]);
    const [indicators, setIndicators] = useState([]);
    const [indicatorGrpup, setIndicatorGrpup] = useState([]);

    const handleOpenModalIndGroup = (indicatorGroup) => {
        setIndicatorGrpup(indicatorGroup);
        setOpenModalIndGroup(true);
    };

    const handleCloseModalIndGroup = () => {
        setOpenModalIndGroup(false);
    };

    const [openModalInd, setOpenModalInd] = useState(false);
    const [indGroupCoding, setIndGroupCoding] = useState('');
    const [indicator, setIndicator] = useState([]);
    const [indGroupName, setIndGroupName] = useState('');

    const handleOpenModalInd = (group_name, groupCoding, indicator) => {
        setIndGroupName(group_name);
        setIndicator(indicator);
        setIndGroupCoding(groupCoding);
        setOpenModalInd(true);
    };

    const handleCloseModalInd = () => {
        setOpenModalInd(false);
    };

    const fetchProcessDataById = async (processId) => {
        try {
            const token = localStorage.getItem('token');
            const response = await ProcessService.getProcessById(databaseName, processId, token);
            const {
                is_subprocess,
                process_father,
                type,
                coding,
                process_name,
                responsible_unit,
                version,
                approval_date,
                linked_documents,
                linked_evidences,
            } = response.process;
            setUnit_name(responsible_unit.unit_name);
            setDate(approval_date);
            setDocuments(response.documentList);
            setEvidences(response.evidenceList);
            setIndicatorGroups(response.indicatorGroupList);
            setIndicators(response.indicatorList);
            setProcessData({
                is_subprocess,
                process_father,
                type,
                coding,
                process_name,
                version,
                linked_documents,
                linked_evidences,
            });
        } catch (error) {
            console.error('Error fetching unit data:', error);
        }
    };

    useEffect(() => {
        fetchProcessDataById(processId);
    }, [processId]);

    return (
        <div className="auth-container">

            <Modal
                id="popupUpdateDoc"
                open={openModalDoc}
                onClose={() => { handleCloseModalDoc() }}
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
                        onClick={() => { handleCloseModalDoc() }}
                        sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                        }}
                    >
                        <CloseIcon />
                    </IconButton>
                    <DocInform processName={processData.process_name} processCoding={processData.coding} doc={doc} />
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                        <Button
                            onClick={() => { handleCloseModalDoc() }}
                            variant="outlined"
                        >
                            Cerrar
                        </Button>
                    </Box>
                </Box>
            </Modal>

            <Modal
                id="popupEvi"
                open={openModalEvi}
                onClose={() => { handleCloseModalEvi() }}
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
                        onClick={() => { handleCloseModalEvi() }}
                        sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                        }}
                    >
                        <CloseIcon />
                    </IconButton>
                    <EviInform processName={processData.process_name} processCoding={processData.coding} evi={evi} />
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                        <Button
                            onClick={() => { handleCloseModalEvi() }}
                            variant="outlined"
                        >
                            Cerrar
                        </Button>
                    </Box>
                </Box>
            </Modal>

            <Modal
                id="popupIndGroup"
                open={openModalIndGroup}
                onClose={() => { handleCloseModalIndGroup() }}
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
                        onClick={() => { handleCloseModalIndGroup() }}
                        sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                        }}
                    >
                        <CloseIcon />
                    </IconButton>
                    <IndGroupInform processName={processData.process_name} processCoding={processData.coding} indicatorGroup={indicatorGrpup} />
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                        <Button
                            onClick={() => { handleCloseModalIndGroup() }}
                            variant="outlined"
                        >
                            Cerrar
                        </Button>
                    </Box>
                </Box>
            </Modal>

            <Modal
                id="popupInd"
                open={openModalInd}
                onClose={() => { handleCloseModalInd() }}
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
                        onClick={() => { handleCloseModalInd() }}
                        sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                        }}
                    >
                        <CloseIcon />
                    </IconButton>
                    <IndInform indGroupName={indGroupName} indGroupCoding={indGroupCoding} indicator={indicator}/>
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                        <Button
                            onClick={() => { handleCloseModalInd() }}
                            variant="outlined"
                        >
                            Cerrar
                        </Button>
                    </Box>
                </Box>
            </Modal>

            <CssBaseline enableColorScheme />
            <SignInContainer direction="column" justifyContent="space-between">
                <Card variant="outlined">
                    <Typography
                        component="h1"
                        variant="h4"
                        textAlign="center"
                        sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
                    >
                        Informe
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
                                id="category"
                                name="category"
                                label="Categoría"
                                fullWidth
                                value={processData.is_subprocess ? "SubProceso" : "Proceso"}
                                disabled
                            />
                        </FormControl>
                        {processData.is_subprocess === 'Subproceso' && (
                            <FormControl>
                                <TextField
                                    id="process"
                                    name="process"
                                    label="Proceso padre"
                                    fullWidth
                                    value={processData.process_father.process_name}
                                    disabled
                                />
                            </FormControl>
                        )}
                        <FormControl>
                            <TextField
                                id="type"
                                name="type"
                                label="Tipo de proceso"
                                fullWidth
                                disabled
                                value={processData.type}
                            />
                        </FormControl>
                        <FormControl fullWidth>
                            <Box display="flex" alignItems="center" height="100%"> {/* Asegura que Box tiene alineación centrada */}
                                <TextField
                                    id="coding"
                                    name="coding"
                                    label="Codificación"
                                    type="text"
                                    value={processData.coding}
                                    disabled
                                />
                            </Box>
                        </FormControl>


                        <FormControl>
                            <TextField

                                fullWidth
                                id="process_name"
                                name="process_name"
                                label="Nombre del proceso"
                                variant="outlined"
                                value={processData.process_name}
                                disabled
                            />
                        </FormControl>
                        <FormControl>
                            <TextField
                                id="unit"
                                name="unit"
                                label="Unidad responsable"
                                fullWidth
                                value={unit_name}
                                disabled
                            />
                        </FormControl>
                        <FormControl>
                            <TextField
                                fullWidth
                                id="version"
                                name="version"
                                label="Versión"
                                variant="outlined"
                                value={processData.version}
                                disabled
                            />
                        </FormControl>

                        <TextField
                            fullWidth
                            id="approval_date"
                            name="approval_date"
                            label="Fecha de aprobación"
                            value={date}
                            disabled
                        />
                        <Stack direction="row">
                            <Typography variant="body1" style={{ color: 'red', marginRight: '5px' }}>
                                *
                            </Typography>
                            <Typography variant="body1" style={{ marginRight: '10px' }}>
                                Documentos de referencia :
                            </Typography>

                        </Stack>

                        {Array.isArray(processData.linked_documents) && processData.linked_documents.length > 0 ? (
                            <>
                                {processData.linked_documents.map((document, index) => (
                                    <Box display="flex" alignItems="center" justifyContent="space-between">
                                        <Stack direction="row" spacing={2}>
                                            <AddLinkIcon style={{ backgroundColor: '#b0b0b0', color: 'white', borderRadius: '50%' }} />
                                            <Typography
                                                sx={{
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                    width: '400px'
                                                }}
                                                variant="body1"
                                                key={index}>
                                                {document.document_name}
                                            </Typography>
                                        </Stack>
                                        <Stack direction="row" spacing={2}>
                                            {document.isParentDocument ? (
                                                <Button
                                                    variant="body2"
                                                    disabled
                                                    style={{ backgroundColor: '#FFA500', color: 'white', borderRadius: '80px' }}
                                                >
                                                    Heredado del padre
                                                </Button>
                                            ) : (
                                                <>
                                                </>
                                            )}
                                        </Stack>
                                        <Stack direction="row" spacing={2}>
                                            <IconButton
                                                onClick={() => handleOpenModalDoc(document)}
                                                style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                                            >
                                                <Visibility />
                                            </IconButton>
                                        </Stack>
                                    </Box>

                                ))}
                            </>
                        ) : (
                            <></>
                        )}

                        {Array.isArray(processData.linked_evidences) && processData.linked_evidences.length > 0 ? (
                            <>
                                {processData.linked_evidences.map((evidence, index) => (
                                    <Box display="flex" alignItems="center" justifyContent="space-between">
                                        <Stack direction="row" spacing={2}>
                                            <AddLinkIcon style={{ backgroundColor: '#b0b0b0', color: 'white', borderRadius: '50%' }} />
                                            <Typography
                                                sx={{
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                    width: '400px'
                                                }}
                                                variant="body1"
                                                key={index}>
                                                {evidence.evidence_name}
                                            </Typography>
                                        </Stack>
                                        <Stack direction="row" spacing={2}>
                                            <IconButton
                                                onClick={() => handleOpenModalEvi(evidence)}
                                                style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                                            >
                                                <Visibility />
                                            </IconButton>
                                        </Stack>
                                    </Box>

                                ))}
                            </>
                        ) : (
                            <></>
                        )}

                        {Array.isArray(documents) && documents.length > 0 ? (
                            <>
                                {documents.map((document, index) => (
                                    <Box display="flex" alignItems="center" justifyContent="space-between">
                                        <Stack direction="row" spacing={2}>
                                            <AddCircleOutlineIcon style={{ backgroundColor: '#6F6F6F', color: 'white', borderRadius: '50%' }} />
                                            <Typography
                                                sx={{
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                    width: '400px'
                                                }}
                                                variant="body1"
                                                key={index}>
                                                {document.document_name}
                                            </Typography>
                                        </Stack>
                                        <Stack direction="row" spacing={2}>
                                            <IconButton
                                                onClick={() => handleOpenModalDoc(document)}
                                                style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                                            >
                                                <Visibility />
                                            </IconButton>
                                        </Stack>
                                    </Box>

                                ))}
                            </>
                        ) : (
                            <></>
                        )}

                        {Array.isArray(processData.linked_documents) && processData.linked_documents.length > 0
                            && Array.isArray(processData.linked_evidences) && processData.linked_evidences.length > 0
                            && Array.isArray(documents) && documents.length > 0 ? (
                            <></>
                        ) : (

                            <Typography variant="body1">
                                {noDocumentsMessageText}
                            </Typography>
                        )}

                        <Stack direction="row">
                            <Typography variant="body1" style={{ color: 'red', marginRight: '5px' }}>
                                *
                            </Typography>
                            <Typography variant="body1" style={{ marginRight: '10px' }}>
                                Evidencias :
                            </Typography>

                        </Stack>
                        {Array.isArray(evidences) && evidences.length > 0 ? (
                            <>
                                {evidences.map((evidence, index) => (
                                    <Box display="flex" alignItems="center" justifyContent="space-between">
                                        <Stack direction="row" spacing={2}>
                                            <AddCircleOutlineIcon style={{ backgroundColor: '#6F6F6F', color: 'white', borderRadius: '50%' }} />
                                            <Typography
                                                sx={{
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                    width: '400px'
                                                }}
                                                variant="body1"
                                                key={index}>
                                                {evidence.evidence_name}
                                            </Typography>
                                        </Stack>
                                        <Stack direction="row" spacing={2}>
                                            <IconButton
                                                onClick={() => handleOpenModalEvi(evidence)}
                                                style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                                            >
                                                <Visibility />
                                            </IconButton>
                                        </Stack>
                                    </Box>

                                ))}
                            </>
                        ) : (
                            <Typography variant="body1">
                                {noEvidencesMessageText}
                            </Typography>
                        )}

                        <Stack direction="row">
                            <Typography variant="body1" style={{ color: 'red', marginRight: '5px' }}>
                                *
                            </Typography>
                            <Typography variant="body1" style={{ marginRight: '10px' }}>
                                Grupo de Indicadores:
                            </Typography>
                        </Stack>
                        {Array.isArray(indicatorGroups) && indicatorGroups.length > 0 ? (
                            <>
                                {indicatorGroups.map((indicatorGroup, index) => (
                                    <Box display="flex" flexDirection="column" key={index}>
                                        <Box display="flex" alignItems="center" justifyContent="space-between">
                                            <Stack direction="row" spacing={2}>
                                                <AddCircleOutlineIcon style={{ backgroundColor: '#6F6F6F', color: 'white', borderRadius: '50%' }} />
                                                <Typography
                                                    sx={{
                                                        whiteSpace: 'nowrap',
                                                        overflow: 'hidden',
                                                        textOverflow: 'ellipsis',
                                                        width: '400px'
                                                    }}
                                                    variant="body1">
                                                    {indicatorGroup.indicator_group_name}
                                                </Typography>
                                            </Stack>
                                            <Stack direction="row" spacing={2}>
                                                <IconButton
                                                    onClick={() => handleOpenModalIndGroup(indicatorGroup)}
                                                    style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                                                >
                                                    <Visibility />
                                                </IconButton>
                                            </Stack>
                                        </Box>

                                        {Array.isArray(
                                            indicators.filter(
                                                (indicator) =>
                                                    indicator.indicatorGroup &&
                                                    indicatorGroups.some(
                                                        (group) => group.id === indicator.indicatorGroup.id
                                                    )
                                            )
                                        ) && indicators.length > 0 ? (
                                            <>
                                                {indicators
                                                    .filter(
                                                        (indicator) =>
                                                            indicator.indicatorGroup &&
                                                            indicatorGroups.some(
                                                                (group) => group.id === indicator.indicatorGroup.id
                                                            )
                                                    )
                                                    .map((indicator, indicatorIndex) => (
                                                        <Box display="flex" flexDirection="column" key={indicatorIndex} style={{ marginTop: '8px' }}>
                                                            <Box display="flex" alignItems="center" justifyContent="space-between">
                                                                <Stack direction="row" spacing={2}>
                                                                    <ul></ul>
                                                                    <AddCircleOutlineIcon style={{ backgroundColor: '#6F6F6F', color: 'white', borderRadius: '50%' }} />
                                                                    <Typography variant="body2">
                                                                        ---
                                                                    </Typography>
                                                                    <Typography
                                                                        sx={{
                                                                            whiteSpace: 'nowrap',
                                                                            overflow: 'hidden',
                                                                            textOverflow: 'ellipsis',
                                                                            width: '315px'
                                                                        }}
                                                                        variant="body2">
                                                                        {indicator.indicator_name}
                                                                    </Typography>
                                                                </Stack>
                                                                <Stack direction="row" spacing={2}>
                                                                    <IconButton
                                                                        onClick={() => handleOpenModalInd(indicatorGroup.indicator_group_name ,indicatorGroup.coding, indicator)}
                                                                        style={{ backgroundColor: '#1976d2', color: 'white', borderRadius: '50%' }}
                                                                    >
                                                                        <Visibility />
                                                                    </IconButton>
                                                                </Stack>
                                                            </Box>
                                                        </Box>
                                                    ))}
                                            </>
                                        ) : (
                                            <></>
                                        )}
                                    </Box>
                                ))}
                            </>
                        ) : (
                            <Typography variant="body1">
                                {noIndicatorsMessageText}
                            </Typography>
                        )}

                    </Box>
                </Card>
            </SignInContainer>
        </div>
    );
};

export default ProcessInform;