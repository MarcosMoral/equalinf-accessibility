//import React from 'react';
import { Link } from 'react-router-dom';
import UserService from '../service/UserService';
import { useNavigate } from "react-router-dom";


import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import AdbIcon from '@mui/icons-material/Adb';

import logo from '../../assets/LOGOTIPO.png';

import AccountCircle from '@mui/icons-material/AccountCircle';

const pages = ['Products', 'Pricing', 'Blog'];
const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];


function Navbar() {
    const isAuthenticated = UserService.isAuthenticated();
    const isAdmin = UserService.adminOnly();

    const navigate = useNavigate();



    const handleLogout = () => {
        const confirmDelete = window.confirm('Are you sure you want to logout this user?');
        if (confirmDelete) {
            UserService.logout();
            navigate('/login')
        }
        window.location.reload()
    };

    const handleHomeClick = () => {
        if (isAuthenticated) {
            navigate('/principalPage');
        } else {
            navigate('/login');
        }
        window.location.reload()
    };


    //
    const [anchorElUser, setAnchorElUser] = React.useState(null);
    const handleOpenUserMenu = (event) => {
        setAnchorElUser(event.currentTarget);
    };
    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };
    //


    return (
        <AppBar position="static">
            <Container maxWidth="xl">
                <Toolbar disableGutters>
                    <Box
                        component="img"
                        src={logo}
                        alt="Mi Logo"
                        sx={{
                            width: 80, // Ajusta el tamaño
                            height: 'auto', // Mantiene la proporción
                            display: 'block',

                        }}
                    />
                    <Typography
                        variant="h6"
                        noWrap
                        component="a"
                        href=""
                        sx={{
                            mr: 2,
                            display: { md: 'flex' },    //revision para tener pantallas pequeñas, 
                            //debemos teneru un logo para en caso de ocultar el texto no perder consitencia
                            fontFamily: 'monospace',
                            fontWeight: 700,
                            letterSpacing: '.15rem',
                            color: 'inherit',
                            textDecoration: 'none',
                        }}
                        onClick={handleHomeClick}
                    >
                        eQualINF
                    </Typography>

                    <Box sx={{ flexGrow: 1, display: { md: 'flex' }, ml: 2 }}>
                        {isAdmin ? (
                            <Button
                                onClick={() => navigate('/admin/user-management')}
                                sx={{ my: 2, color: 'white', display: 'block' }}
                            >
                                Gestión de usuarios
                            </Button>
                        ) : null}
                        {isAdmin ? (
                            <Button
                                onClick={() => navigate('/admin/unit-management')}
                                sx={{ my: 2, color: 'white', display: 'block' }}
                            >
                                Gestión de unidades
                            </Button>
                        ) : null}
                    </Box>

                    {isAuthenticated ? (
                        <Box sx={{ flexGrow: 0 }}>
                            <Tooltip title="Open settings">
                                <IconButton
                                    size="large"
                                    aria-label="account of current user"
                                    aria-controls="menu-appbar"
                                    aria-haspopup="true"
                                    onClick={handleOpenUserMenu}
                                    color="inherit"
                                    sx={{ p: 0 }}
                                >
                                    <AccountCircle />
                                </IconButton>
                            </Tooltip>
                            <Menu
                                sx={{ mt: '45px' }}
                                id="menu-appbar"
                                anchorEl={anchorElUser}
                                anchorOrigin={{
                                    vertical: 'top',
                                    horizontal: 'right',
                                }}
                                keepMounted
                                transformOrigin={{
                                    vertical: 'top',
                                    horizontal: 'right',
                                }}
                                open={Boolean(anchorElUser)}
                                onClose={handleCloseUserMenu}
                            >
                                <MenuItem onClick={() => {
                                    handleCloseUserMenu();
                                    navigate('/profile');
                                }}>
                                    <Typography sx={{ textAlign: 'center' }}>Profile</Typography>
                                </MenuItem>
                                <MenuItem onClick={() => {
                                    handleCloseUserMenu();
                                    handleLogout();
                                }}>
                                    <Typography sx={{ textAlign: 'center' }}>Logout</Typography>
                                </MenuItem>

                            </Menu>
                        </Box>
                    ) : null}
                </Toolbar>
            </Container>
        </AppBar>
    );
}

export default Navbar;
