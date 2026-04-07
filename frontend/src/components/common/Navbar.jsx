// src/components/common/Navbar.jsx
import * as React from 'react';
import { useNavigate, Link as RouterLink } from "react-router-dom";
import UserService from '../service/UserService';
import { useDatabase } from '../../context/DatabaseContext';

// imports for styled components
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';

// imports for perfil menu
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import Popper from '@mui/material/Popper';
import Paper from '@mui/material/Paper';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import MenuList from '@mui/material/MenuList';
import AccountCircle from '@mui/icons-material/AccountCircle';

// imports for logo
import IconButton from '@mui/material/IconButton';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import logo from '../../assets/LOGOTIPO.png';


function Navbar() {
    const { databaseName } = useDatabase();
    const isAuthenticated = UserService.isAuthenticated();
    const isAdmin = UserService.adminOnly();

    const navigate = useNavigate();

    const handleLogout = () => {
        const confirmDelete = window.confirm('¿Está seguro de que quiere cerrar sesión?');
        if (confirmDelete) {
            UserService.logout();
            navigate('/login')
        }
    };
    const handleHomeClick = () => {
        if (isAuthenticated) {
            if (isAdmin) navigate('/principalPage');
            else navigate('/principalPageUser');

        } else {
            navigate('/login');
        }
    };

    // Menú Usuario
    const [anchorElUser, setAnchorElUser] = React.useState(null);
    const handleOpenUserMenu = (event) => {
        setAnchorElUser(event.currentTarget);
    };
    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };
    // Menú Gestión de Estructura
    const [anchorAdmin, setAnchorAdmin] = React.useState(null);
    const handleOpenAdminMenu = (event) => {
        setAnchorAdmin(event.currentTarget);
    };
    const handleCloseAdminMenu = () => {
        setAnchorAdmin(null);
    };
    // Menú Complimentación
    const [anchorProcess, setAnchorProcess] = React.useState(null);
    const handleOpenProcessMenu = (event) => {
        setAnchorProcess(event.currentTarget);
    };
    const handleCloseProcessMenu = () => {
        setAnchorProcess(null);
    };

    return (
        <AppBar position="sticky" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
            <Container maxWidth="false" disableGutters>
                <Toolbar disableGutters sx={{ minHeight: 48, py: 0, px: { xs: 1, sm: 4 }, flexWrap: 'wrap' }}>
                    <Link
                        component={RouterLink}
                        to="/"
                        aria-label="Ir a la página de inicio"
                        underline="none"
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            p: 1,
                            border: '2px solid transparent',
                            borderRadius: 2,
                            transition: 'border-color 0.3s ease, background-color 0.3s ease',
                            '&:hover': {
                                borderColor: 'primary.main',
                                backgroundColor: 'rgba(0, 0, 0, 0.04)',
                                boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.2)',
                            },
                            color: 'inherit',
                            textDecoration: 'none',
                        }}
                    >
                        <Box
                            component="img"
                            src={logo}
                            alt=""
                            sx={{
                                width: 64,
                                height: 'auto',
                                transition: 'transform 0.2s ease',
                                '&:hover': {
                                    transform: 'scale(1.05)',
                                },
                            }}
                        />
                        <Typography
                            variant="h6"
                            component="span"
                            sx={{
                                fontWeight: 700,
                                letterSpacing: '.12rem',
                                color: 'inherit',
                                textDecoration: 'none',
                                fontSize: { xs: '1.325rem', sm: '1.575rem' },
                            }}
                        >
                            eQualINF
                        </Typography>
                    </Link>
                    <Box component="nav" aria-label="Navegación principal" sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
                        {isAuthenticated && (
                            <Box sx={{ display: 'inline-flex', alignItems: 'center', ml: 2 }}>
                                <MenuItem onClick={() => { handleHomeClick(); }} sx={{ fontSize: { xs: '1rem', sm: '1.05rem' }, py: 4.2 }}>
                                    SAICs
                                </MenuItem>
                            </Box>
                        )}


                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            {databaseName && (
                                <>
                                    {isAdmin && (
                                        <Box sx={{ display: 'inline-flex', alignItems: 'center', ml: 2 }}>
                                            <Tabs value={false} aria-label="admin tabs">
                                                <Tab
                                                    onClick={handleOpenAdminMenu}
                                                    aria-controls={anchorAdmin ? 'menu-admin' : undefined}
                                                    aria-expanded={Boolean(anchorAdmin)}
                                                    label={"Gestión de Estructura"}
                                                    icon={<ExpandMoreIcon sx={{
                                                        ml: 0.5,
                                                        transform: anchorAdmin ? 'rotate(180deg)' : 'rotate(0deg)',
                                                        transition: 'transform 200ms ease',
                                                    }} />}
                                                    iconPosition="end"
                                                    sx={{
                                                        color: 'white',
                                                        textTransform: 'none',
                                                        fontSize: { xs: '0.98rem', sm: '1.05rem' },
                                                        py: 4.2,
                                                        px: 0
                                                    }}
                                                />
                                            </Tabs>
                                            <Popper
                                                id="menu-admin"
                                                open={Boolean(anchorAdmin)}
                                                anchorEl={anchorAdmin}
                                                placement="bottom"
                                                disablePortal={false}
                                                sx={{ zIndex: (theme) => theme.zIndex.drawer + 2 }}
                                            >
                                                <ClickAwayListener onClickAway={handleCloseAdminMenu}>
                                                    <Paper elevation={3}>
                                                        <MenuList autoFocusItem={Boolean(anchorAdmin)}>
                                                            <MenuItem onClick={() => {
                                                                handleCloseAdminMenu();
                                                                navigate('/admin/user-management');
                                                            }}>
                                                                Gestión de Usuarios/as
                                                            </MenuItem>
                                                            <MenuItem onClick={() => {
                                                                handleCloseAdminMenu();
                                                                navigate('/admin/unit-management');
                                                            }}>
                                                                Gestión de Unidades
                                                            </MenuItem>
                                                            <MenuItem onClick={() => {
                                                                handleCloseAdminMenu();
                                                                navigate('/admin/attrib-management');
                                                            }}>
                                                                Gestión de Atributos
                                                            </MenuItem>
                                                            <MenuItem onClick={() => {
                                                                handleCloseAdminMenu();
                                                                navigate('/admin/process-management');
                                                            }}>
                                                                Gestión de Procesos
                                                            </MenuItem>
                                                        </MenuList>
                                                    </Paper>
                                                </ClickAwayListener>
                                            </Popper>
                                            {isAuthenticated && (
                                                <Box sx={{ display: 'inline-flex', alignItems: 'center', ml: 2 }}>
                                                    <Tabs value={false} aria-label="process tabs">
                                                        <Tab
                                                            onClick={handleOpenProcessMenu}
                                                            aria-controls={anchorProcess ? 'menu-process' : undefined}
                                                            aria-expanded={Boolean(anchorProcess)}
                                                            label={"Cumplimentación"}
                                                            icon={<ExpandMoreIcon sx={{
                                                                ml: 0.5,
                                                                transform: anchorProcess ? 'rotate(180deg)' : 'rotate(0deg)',
                                                                transition: 'transform 200ms ease',
                                                            }} />}
                                                            iconPosition="end"
                                                            sx={{
                                                                color: 'white',
                                                                textTransform: 'none',
                                                                fontSize: { xs: '0.98rem', sm: '1.05rem' },
                                                                py: 4.2,
                                                                px: 0
                                                            }}
                                                        />
                                                    </Tabs>
                                                    <Popper
                                                        id="menu-process"
                                                        open={Boolean(anchorProcess)}
                                                        anchorEl={anchorProcess}
                                                        placement="bottom"
                                                        disablePortal={false}
                                                        sx={{ zIndex: (theme) => theme.zIndex.drawer + 2 }}
                                                    >
                                                        <ClickAwayListener onClickAway={handleCloseProcessMenu}>
                                                            <Paper elevation={3}>
                                                                <MenuList autoFocusItem={Boolean(anchorProcess)}>
                                                                    <MenuItem onClick={() => {
                                                                        handleCloseProcessMenu();
                                                                        navigate('/user/process-instance');
                                                                    }}>
                                                                        Listado de Procesos
                                                                    </MenuItem>
                                                                </MenuList>
                                                            </Paper>
                                                        </ClickAwayListener>
                                                    </Popper>
                                                </Box>
                                            )}
                                        </Box>
                                    )}
                                </>
                            )}
                        </Box>
                    </Box>

                    {isAuthenticated ? (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Typography variant="h6"
                                component="span"
                                sx={{
                                    fontWeight: 700,
                                    letterSpacing: '.15rem',
                                    color: 'inherit'
                                }}
                            >
                                SAIC {databaseName ? databaseName.match(/(\d{4}_\d{4})$/)[0] : ''}
                            </Typography>
                            <Tooltip title="Menú de usuario" arrow>
                                <IconButton
                                    size="large"
                                    aria-label="Menú de cuenta de usuario"
                                    aria-controls="menu-appbar"
                                    aria-haspopup="true"
                                    onClick={handleOpenUserMenu}
                                    color="inherit"
                                    sx={{
                                        p: 0,
                                        transition: 'transform 0.3s ease, color 0.3s ease', // Animaciones suaves
                                        '&:hover': {
                                            transform: 'scale(1.2)', // Escala al pasar el ratón
                                        },
                                    }}
                                >
                                    <AccountCircle />
                                    <ExpandMoreIcon sx={{
                                        transform: anchorElUser ? 'rotate(180deg)' : 'rotate(0deg)',
                                        transition: 'transform 200ms ease',
                                    }} />
                                </IconButton>
                            </Tooltip>
                            <Popper
                                id="menu-appbar"
                                open={Boolean(anchorElUser)}
                                anchorEl={anchorElUser}
                                placement="bottom-end"
                                disablePortal={false}
                                sx={{ zIndex: (theme) => theme.zIndex.drawer + 2 }}
                            >
                                <ClickAwayListener onClickAway={handleCloseUserMenu}>
                                    <Paper elevation={3} sx={{ mt: '32px' }}>
                                        <MenuList autoFocusItem={Boolean(anchorElUser)}>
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
                                        </MenuList>
                                    </Paper>
                                </ClickAwayListener>
                            </Popper>
                        </Box>
                    ) : null}
                </Toolbar>
            </Container>
        </AppBar >
    );
}

export default Navbar;
