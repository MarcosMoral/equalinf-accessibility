// src/components/common/Navbar.jsx
import * as React from 'react';
import { useNavigate } from "react-router-dom";
import UserService from '../service/UserService';

// imports for styled components
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';

// imports for perfil menu
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Tooltip from '@mui/material/Tooltip';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import AccountCircle from '@mui/icons-material/AccountCircle';

// imports for logo
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import logo from '../../assets/LOGOTIPO.png';


function Navbar() {
    const isAuthenticated = UserService.isAuthenticated();
    const isAdmin = UserService.adminOnly();

    const navigate = useNavigate();

    const handleLogout = () => {
        const confirmDelete = window.confirm('¿Está seguro de que quiere cerrar sesión?');
        if (confirmDelete) {
            UserService.logout();
            navigate('/login')
        }
        window.location.reload()
    };

    const handleHomeClick = () => {
        if (isAuthenticated) {
            if (isAdmin) navigate('/principalPage');
            else navigate('/principalPageUser');

        } else {
            navigate('/login');
        }
        window.location.reload()
    };

    const [anchorElUser, setAnchorElUser] = React.useState(null);
    const handleOpenUserMenu = (event) => {
        setAnchorElUser(event.currentTarget);
    };
    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };

    return (
        <AppBar position="static">
            <Container maxWidth="xl">
                <Toolbar disableGutters>
                    <IconButton onClick={handleHomeClick} sx={{ p: 0 }}>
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
                    </IconButton>
                    <Typography
                        variant="h6"
                        noWrap
                        component="a"
                        href=""
                        sx={{
                            mr: 2,
                            display: { md: 'flex' },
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
                        {(localStorage.getItem('databaseName')) ? (<>
                            {isAdmin ? (<>
                                <Button
                                    onClick={() => navigate('/admin/user-management')}
                                    sx={{ my: 2, color: 'white', display: 'block' }}
                                >
                                    Gestión de usuarios/as
                                </Button>
                                <Button
                                    onClick={() => navigate('/admin/unit-management')}
                                    sx={{ my: 2, color: 'white', display: 'block' }}
                                >
                                    Gestión de unidades
                                </Button>
                                <Button
                                    onClick={() => navigate('/admin/process-management')}
                                    sx={{ my: 2, color: 'white', display: 'block' }}
                                >
                                    Gestión de Procesos
                                </Button>
                                <Button
                                    onClick={() => navigate('/admin/attrib-management')}
                                    sx={{ my: 2, color: 'white', display: 'block' }}
                                >
                                    Gestión de Atributos
                                </Button>
                            </>
                            ) : null}
                            <Button
                                onClick={() => window.location.href = '/user/process-instance'}
                                sx={{ my: 2, color: 'white', display: 'block' }}
                            >
                                Listado de Procesos
                            </Button>
                        </>
                        ) : null}
                    </Box>

                    {isAuthenticated ? (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Typography variant="h6"
                                sx={{
                                    fontFamily: 'monospace',
                                    fontWeight: 700,
                                    letterSpacing: '.15rem',
                                    color: 'inherit'
                                }}
                            >
                                SAIC {localStorage.getItem('databaseName') ? localStorage.getItem('databaseName').match(/(\d{4}_\d{4})$/)[0] : ''}
                            </Typography>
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
                                    <Typography sx={{ textAlign: 'center' }}>Perfil</Typography>
                                </MenuItem>
                                <MenuItem onClick={() => {
                                    handleCloseUserMenu();
                                    handleLogout();
                                }}>
                                    <Typography sx={{ textAlign: 'center' }}>Cerrar Sesión</Typography>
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
