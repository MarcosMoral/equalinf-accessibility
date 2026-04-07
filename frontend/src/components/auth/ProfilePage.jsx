// src/components/auth/ProfilePage.jsx
import React, { useState, useEffect } from 'react';
import UserService from '../service/UserService';

// imports for styled components
import CssBaseline from '@mui/material/CssBaseline';
import { Typography } from "@mui/material";
import Card from '../common/ResponsiveCard';
import FormContainer from '../common/FormContainer';



function ProfilePage() {
    const [profileInfo, setProfileInfo] = useState({});

    useEffect(() => {
        fetchProfileInfo();
    }, []);

    const fetchProfileInfo = async () => {
        try {
            const token = localStorage.getItem('token'); // Retrieve the token from localStorage
            const response = await UserService.getYourProfile(token);
            setProfileInfo(response.user);
        } catch (error) {
            console.error('Error fetching profile information:', error);
        }
    };

    return (
        <div className="profile-page-container">
            <CssBaseline enableColorScheme />
            <FormContainer direction="column" justifyContent="space-between">
                <Card variant="outlined">
                    <Typography
                        component="h1"
                        variant="h4"
                        textAlign="center"
                        sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
                        gutterBottom
                    >
                        Información del perfil
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        Nombre de usuario: {profileInfo.username}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        Correo electrónico: {profileInfo.email}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        Rol: {profileInfo.role}
                    </Typography>


                </Card>
            </FormContainer>
        </div>
    );
}

export default ProfilePage;
