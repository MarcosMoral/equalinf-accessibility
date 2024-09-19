// components/UserManagementPage.js
import React, { useState, useEffect } from 'react';

import UnitService from '../service/UnitService';

import Grid from '@mui/material/Grid2';

//Imports for the search bar
import { styled, alpha } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';

import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';

//Imports for popup
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';


import { useNavigate } from 'react-router-dom';

// Search bar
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
    marginLeft: theme.spacing(3),
    width: 'auto',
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

// Popup
const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2),
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1),
  },
}));

function UnitManagementPage() {
  const [unit, setUnit] = useState([]);
  const [name, setName] = useState('')

  const [open, setOpen] = React.useState(false);
  const [user, setUser] = useState();

  const navigate = useNavigate();

  const handleInputChange = async (e) => {
    const name = e.target.value;
    setName(name)
    if (name) {
      try {
        const token = localStorage.getItem('token'); // Retrieve the token from localStorage
        const response = await UnitService.getUnitsByName(name, token);
        setUnit(response.unitList)
      } catch (error) {
        console.error('Error fetching Unit:', error);
      }
    }
    if (name.length === 0) {
      fetchUnit();
    }
  };

  useEffect(() => {
    // Fetch Unit data when the component mounts
    fetchUnit();
  }, []);

  const fetchUnit = async () => {
    try {

      const token = localStorage.getItem('token'); // Retrieve the token from localStorage
      const response = await UnitService.getAllUnits(token);
      setUnit(response.unitList); // Assuming the list of Unit is under the key 'unitList'
    } catch (error) {
      console.error('Error fetching Unit:', error);
    }
  };


  const deleteUnit = async (unitId) => {
    try {
      // Prompt for confirmation before deleting the unit
      const confirmDelete = window.confirm('¿Seguro que quieres borrar la unidad?');

      const token = localStorage.getItem('token'); // Retrieve the token from localStorage
      if (confirmDelete) {
        await UnitService.deleteUnit(unitId, token);
        // After deleting the unit, fetch the updated list of Unit
        fetchUnit();
      }
    } catch (error) {
      console.error('Error deleting unit:', error);
    }
  };

  const handleClickOpen = (user) => {
    setUser(user);
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  const navigateUpdate = (unitId) => {
    navigate(`/update-unit/${unitId}`)
  };

  const navigateAddUnit = () => {
    navigate("/addUnit")
  };

  return (

    <div>

      <React.Fragment>
        <BootstrapDialog
          onClose={handleClose}
          aria-labelledby="customized-dialog-title"
          open={open}
        >
          <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
            INFO
          </DialogTitle>
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={(theme) => ({
              position: 'absolute',
              right: 8,
              top: 8,
              color: theme.palette.grey[500],
            })}
          >
            <CloseIcon />
          </IconButton>
          <DialogContent dividers>
            {user && (
              <div>
                <Typography gutterBottom>
                  Usuario: {user.username}
                </Typography>
                <Typography gutterBottom>
                  Correo: {user.email}
                </Typography>
                <Typography gutterBottom>
                  Rol: {user.role}
                </Typography>
              </div>
            )}
          </DialogContent>
          <DialogActions>
            <Button autoFocus onClick={handleClose}>
              CLOSE
            </Button>
          </DialogActions>
        </BootstrapDialog>
      </React.Fragment>

      <h2>Gestión de unidades</h2>

      <Grid container spacing={2}>
        <Grid size={80}>

          <Search>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Buscar…"
              inputProps={{ 'aria-label': 'Buscar' }}
              value={name}
              onChange={handleInputChange}
              fullWidth
            />
          </Search>

        </Grid>

        {Array.isArray(unit) && unit.length > 0 ? (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Nombre</TableCell>
                  <TableCell>Responsable</TableCell>
                  <TableCell>Usuarios Autorizados</TableCell>
                  <TableCell>Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {unit.map(unit => (
                  <TableRow key={unit.id}>
                    <TableCell>
                      <Typography>{unit.id}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography>{unit.unit_name}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography onClick={() => handleClickOpen(unit.responsible)} style={{ cursor: 'pointer', color: 'blue' }}>
                        {unit.responsible.username}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      {unit.authorizedUsers.map((user, index) => (
                        <Typography key={user.id} onClick={() => handleClickOpen(user)} style={{ cursor: 'pointer', color: 'blue', display: 'inline' }}>
                          {user.username}{index < unit.authorizedUsers.length - 1 ? ', ' : ''}
                        </Typography>
                      ))}
                    </TableCell>
                    <TableCell>
                      <Button className='delete-Button' variant="contained" color='error' onClick={() => deleteUnit(unit.id)}>Delete</Button>
                      <Button fullWidth variant="contained" onClick={() => navigateUpdate(unit.id)}>Update</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <p>Unidad no encontrada</p>
        )}
        <Button className='reg-Button' variant="contained" onClick={navigateAddUnit}>Add Unit</Button>
      </Grid>
    </div>




  );
}

export default UnitManagementPage;
