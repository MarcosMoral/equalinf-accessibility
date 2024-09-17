// components/UserManagementPage.js
import React, { useState, useEffect } from 'react';

import UnitService from '../service/UnitService';

import Grid from '@mui/material/Grid2';

//Imports for the search bar
import { styled, alpha } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';

import Button from '@mui/material/Button';


//import { useNavigate } from 'react-router-dom';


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

function UnitManagementPage() {
  const [unit, setUnit] = useState([]);
  const [name, setName] = useState('')
  
  //const navigate = useNavigate();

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
    if(name.length === 0){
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

  // const navigateUpdate =  (userId) => {
  //   navigate(`/update-unit/${userId}`)
  // };

  // const navigateRegister = () => {
  //   navigate("/register")
  // };

  return (

    <div className="unit-management-container">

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
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Responsable</th>
              </tr>
            </thead>
            <tbody>
              {unit.map(unit => (
                <tr key={unit.id}>
                  <td>{unit.id}</td>
                  <td>{unit.unit_name}</td>
                  <td>{unit.responsible.username}</td>
                  <td></td>
                  <td>
                    <Button className='delete-Button'variant="contained" color='error' onClick={() => deleteUnit(unit.id)}>Delete</Button>
                    <Button fullWidth variant="contained">Update</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        ) : (
          <p>Unidad no encontrado</p> // Mensaje opcional si la lista está vacía
        )}
        <Button className='reg-Button' variant="contained">Add User</Button>
      </Grid>
    </div >

  );
}

export default UnitManagementPage;
