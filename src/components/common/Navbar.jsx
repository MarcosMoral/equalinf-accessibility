import React from 'react';
import { Link } from 'react-router-dom';
import UserService from '../service/UserService';
import { useNavigate } from "react-router-dom";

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


    return (
        <nav>
            <ul>
                <li><Link onClick={handleHomeClick}>eQualINF</Link></li>
                {isAuthenticated && <li><Link to="/profile">Perfil</Link></li>}
                {isAdmin && <li><Link to="/admin/user-management">Gestión de usuarios</Link></li>}
                {isAdmin && <li><Link to="/admin/unit-management">Gestión de unidades</Link></li>}
                {isAuthenticated && <li><Link onClick={handleLogout}>Cerrar sesión</Link></li>}
            </ul>
        </nav>
    );
}

export default Navbar;
