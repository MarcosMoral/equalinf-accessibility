import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Backdrop, CircularProgress, useMediaQuery, Typography, Paper } from '@mui/material';
import { useTheme } from '@mui/material/styles';


import ProcessService from '../service/ProcessService';

// imports for styled components
import { DataGrid } from '@mui/x-data-grid';
import { esES } from '@mui/x-data-grid/locales';
import Grid from '@mui/material/Grid2';

//Imports for the search bar
import { styled, alpha } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';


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

function ChangeStatePage({ open, handleClose, handleConfirm, selectedRow }) {
  const [timeLeft, setTimeLeft] = useState(5); // Tiempo en segundos
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);
  const [loading, setLoading] = useState(false); // Estado para el Backdrop

  const [process, setProcess] = useState([]); // Lista completa de procesos
  const [filteredProcesses, setFilteredProcesses] = useState([]);  // Lista auxiliar filtrada

  const [selectedProcess, setSelectedProcess] = useState([]);

  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('lg'));

  const [name, setName] = useState('')  // Valor del input de búsqueda
  // Función para normalizar cadenas (eliminar acentos, convertir a minúsculas, etc.)
  const normalizeString = (str) => {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  };
  const handleInputChange = async (e) => {
    const name = e.target.value;
    setName(name)

    if (name) {
      const normalizedName = normalizeString(name);  // Normalizar el valor del input
      // Filtrar los procesos utilizando el campo serializedInfo, normalizando ambos lados
      const filtered = process.filter((processObj) =>
        normalizeString(processObj.serializedInfo).includes(normalizedName)  // Filtra por serializedInfo normalizado
      );

      setFilteredProcesses(filtered);
    } else {
      // Si el campo de búsqueda está vacío, restaurar la lista completa
      setFilteredProcesses(process);
    }

  };

  useEffect(() => {
    if (open) {
      setTimeLeft(5); // Reiniciar el temporizador al abrir
      setIsButtonDisabled(true); // Deshabilitar el botón inicialmente

      // Temporizador que decrementa cada segundo
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer); // Detener el temporizador al llegar a 0
            setIsButtonDisabled(false); // Habilitar el botón
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      // Limpiar el temporizador si el popup se cierra
      return () => clearInterval(timer);
    }
  }, [open]);

  useEffect(() => {
    fetchProcess();
  }, [selectedRow]); // Llamar a fetchProcess cuando selectedRow cambie
  const fetchProcess = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await ProcessService.getAllProcesses(selectedRow.databaseName, token);

      const processesWithSerializedInfo = response.processList ? response.processList.map((process) => {
        let serializedInfo = '';
        serializedInfo += process.type || '';
        serializedInfo += process.coding || '';
        serializedInfo += process.process_name || '';
        serializedInfo += process.responsible_unit.unit_name || '';
        serializedInfo += process.version.toString() || '';
        serializedInfo += process.approval_date.toString() || '';
        if (process.process_father) {
          serializedInfo += process.process_father.process_name;
        }
        return {
          ...process,
          serializedInfo,
        };
      }) : [];

      setProcess(processesWithSerializedInfo);
      setFilteredProcesses(processesWithSerializedInfo);

    } catch (error) {
      console.error('Error fetching Process:', error);
    }
  };
  const columns = [
    { field: 'type', headerName: 'Tipo' },
    { field: 'coding', headerName: 'Codificación', width: 130 },
    { field: 'process_name', headerName: 'Nombre', sortable: false },
    {
      field: 'responsible_unit_name',
      headerName: 'Unidad Responsable',
      sortable: false,
      width: 180,
    },
    { field: 'version', headerName: 'Versión', sortable: false },
    {
      field: 'approval_date',
      headerName: (
        <div style={{ whiteSpace: 'pre-line' }}>
          Fecha de{'\n'}aprobación
        </div>
      ),
      sortable: false
    },
    {
      field: 'process_father', headerName: (
        <div style={{ whiteSpace: 'pre-line' }}>
          Proceso{'\n'}padre
        </div>
      ), sortable: false
    },
  ];
  const rows = filteredProcesses.map((process) => {
    return {
      id: process.id,
      type: process.type,
      coding: process.coding,
      process_name: process.process_name,
      responsible_unit: process.responsible_unit,
      responsible_unit_name: process.responsible_unit.unit_name,
      version: process.version,
      approval_date: process.approval_date,
      process_father: process.process_father ? `${process.process_father.coding} ${process.process_father.process_name}` : '-',
    };
  });
  const paginationModel = { page: 0, pageSize: 5 };

  const handleConfirmWithLoading = async () => {
    setLoading(true); // Mostrar el Backdrop
    try {
      const selectedProcessIds = selectedProcess.map(proc => proc.id);
      const token = localStorage.getItem('token');
      const response = await ProcessService.setHidden(selectedRow.databaseName, selectedProcessIds, token);
      console.log('Response from updateProcessState:', response);
      await handleConfirm(); // Ejecutar la función de confirmación
    } catch (error) {
      console.error('Error al confirmar:', error);
    } finally {
      setLoading(false); // Ocultar el Backdrop
    }
  };

  // Manejar la selección de filas en el DataGrid
  const handleProcessSelection = (selectedIds) => {
    const selectedProcs = process.filter((proc) => selectedIds.includes(proc.id));
    console.log('Selected processes:', selectedProcs);
    setSelectedProcess(selectedProcs);
  };

  return (
    <>
      {/* Diálogo principal */}
      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth={fullScreen}
        maxWidth={'lg'}
        PaperProps={{
          component: 'form',
          onSubmit: (event) => {
            event.preventDefault();
            if (!isButtonDisabled) {
              handleConfirmWithLoading(); // Confirmar con el overlay de carga
            }
          },
          sx: { backgroundImage: 'none' },
        }}
      >
        {selectedRow && (selectedRow.state === 'Abierto') && (
          <>
            <DialogTitle>Procesos a ocultar</DialogTitle>
            <DialogContent>
              <Grid size={80}>
                <Search>
                  <SearchIconWrapper>
                    <SearchIcon />
                  </SearchIconWrapper>
                  <StyledInputBase
                    placeholder="Buscar proceso/subproceso"
                    inputProps={{ 'aria-label': 'buscar' }}
                    value={name}
                    onChange={handleInputChange}
                    fullWidth
                  />
                </Search>
              </Grid>

              <Paper sx={{ width: '100%' }}>
                <DataGrid
                  localeText={esES.components.MuiDataGrid.defaultProps.localeText}
                  rows={rows}
                  columns={columns}
                  initialState={{ pagination: { paginationModel } }}
                  pageSizeOptions={[5, 10, 20]}
                  checkboxSelection
                  onRowSelectionModelChange={handleProcessSelection}
                  keepNonExistentRowsSelected
                />
              </Paper>

              {filteredProcesses.length <= 0 ? (
                <Typography variant="body1" color='error' align='center' gutterBottom>
                  Procesos o subprocesos no encontrados
                </Typography>
              ) : (
                null
              )}
            </DialogContent>
          </>
        )}


        <DialogTitle align="center">
                  Confirmar cambio del estado
                  {selectedRow && selectedRow.state ? ` ${selectedRow.state}` : ''} al estado
                  {selectedRow && selectedRow.state === 'Abierto' ? ' Desplegado' : ' Cerrado'}
                </DialogTitle>
        <DialogContent>
          <DialogContentText align="center">
            ¿Estás seguro de que deseas cambiar el estado? <br />
            El botón "Continuar" estará habilitado en {timeLeft} segundos.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancelar</Button>
          <Button variant="contained" type="submit" disabled={isButtonDisabled}>
            {isButtonDisabled ? `Esperando (${timeLeft} seg)` : 'Continuar'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Backdrop para bloquear la interacción */}
      <Backdrop
        open={loading}
        sx={{
          color: '#fff',
          zIndex: (theme) => theme.zIndex.modal + 1, // Aseguramos que sea más alto que el Dialog
        }}
      //onClick={() => setLoading(false)}
      >
        <CircularProgress color="inherit" size="4rem" />
      </Backdrop>
    </>
  );
}

ChangeStatePage.propTypes = {
  handleClose: PropTypes.func.isRequired,
  handleConfirm: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
};

export default ChangeStatePage;