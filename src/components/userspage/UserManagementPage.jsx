// components/UserManagementPage.js
import React, { useState, useEffect } from 'react';

import UserService from '../service/UserService';

import Grid from '@mui/material/Grid2';

//Imports for the search bar
import { styled, alpha } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';

import Button from '@mui/material/Button';

import { useNavigate } from 'react-router-dom';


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

function UserManagementPage() {
  const [users, setUsers] = useState([]);
  const [username, setUsername] = useState('')
  const navigate = useNavigate();

  const handleInputChange = async (e) => {
    const username = e.target.value;
    setUsername(username)
    if (username) {
      try {
        const token = localStorage.getItem('token'); // Retrieve the token from localStorage
        const response = await UserService.getUserByUsername(username, token);
        setUsers(response.userList)
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    }
    if(username.length === 0){
      fetchUsers();
    }
  };

  useEffect(() => {
    // Fetch users data when the component mounts
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {

      const token = localStorage.getItem('token'); // Retrieve the token from localStorage
      const response = await UserService.getAllUsers(token);
      setUsers(response.userList); // Assuming the list of users is under the key 'userList'
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };


  const deleteUser = async (userId) => {
    try {
      // Prompt for confirmation before deleting the user
      const confirmDelete = window.confirm('¿Seguro que quieres borrar este usuario?');

      const token = localStorage.getItem('token'); // Retrieve the token from localStorage
      if (confirmDelete) {
        await UserService.deleteUser(userId, token);
        // After deleting the user, fetch the updated list of users
        fetchUsers();
      }
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  const navigateUpdate =  (userId) => {
    navigate(`/update-user/${userId}`)
  };

  const navigateRegister = () => {
    navigate("/register")
  };

  return (

    <div className="user-management-container">

      <h2>Gestión de usuarios</h2>

      <Grid container spacing={2}>
        <Grid size={80}>

          <Search>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Search…"
              inputProps={{ 'aria-label': 'search' }}
              value={username}
              onChange={handleInputChange}
              fullWidth
            />
          </Search>

        </Grid>

        {Array.isArray(users) && users.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Usuario</th>
                <th>Correo</th>
                <th>Rol</th>
                <th>Unidades</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td></td>
                  <td>
                    <Button className='delete-Button'variant="contained" color='error' onClick={() => deleteUser(user.id)}>Delete</Button>
                    <Button fullWidth variant="contained" onClick={() => navigateUpdate(user.id)}>Update</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        ) : (
          <p>Usuarios no encontrados</p> // Mensaje opcional si la lista está vacía
        )}
        <Button className='reg-Button' variant="contained" onClick={navigateRegister}>Add User</Button>
      </Grid>
    </div >

  );
}

export default UserManagementPage;
