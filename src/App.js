import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from './components/common/Navbar';
import LoginPage from './components/auth/LoginPageDrip';//Uso del drip de la nueva version
import PrincipalPage from './components/userspage/PrincipalPage';
import RegistrationPage from './components/auth/RegistrationPageDrip';//Uso del drip de la nueva version
import AddUnitPage from './components/unitpage/AddUnitPageDrip';//Uso del drip de la nueva version
import FooterComponent from './components/common/Footer';
import UserService from './components/service/UserService';
import UpdateUser from './components/userspage/UpdateUserDrip';//Uso del drip de la nueva version
import UpdateUnit from './components/unitpage/UpdateUnitDrip';//Uso del drip de la nueva version
import UserManagementPage from './components/userspage/UserManagementPage';
import UnitManagementPage from './components/unitpage/UnitManagementPage';
import ProfilePage from './components/userspage/ProfilePageDrip';//Uso del drip de la nueva version
import { Container, Box } from '@mui/material'; // Import Material UI components
import Grid from '@mui/material/Grid2';

function App() {
  return (
    <BrowserRouter>
      <div className="App" style={{ display: 'flex', flexDirection: 'column' }}>
        <Navbar />

        <Box sx={{ flexGrow: 1, backgroundColor: '#ebf5fb', py: 4 }}>  {/* Fondo de color pastel */}
          <Container>
            <Grid
              container
              direction="column"
              //justifyContent="center"
              alignItems="center"
              sx={{ minHeight: '80vh' }}
            >
              
                <Routes>
                  <Route exact path="/" element={<LoginPage />} />
                  <Route exact path="/principalPage" element={<PrincipalPage />} />
                  <Route exact path="/login" element={<LoginPage />} />
                  <Route path="/profile" element={<ProfilePage />} />

                  {/* Check if user is authenticated and admin before rendering admin-only routes */}
                  {UserService.adminOnly() && (
                    <>
                      <Route path="/register" element={<RegistrationPage />} />
                      <Route path="/addUnit" element={<AddUnitPage />} />
                      <Route path="/admin/user-management" element={<UserManagementPage />} />
                      <Route path="/admin/unit-management" element={<UnitManagementPage />} />
                      <Route path="/update-user/:userId" element={<UpdateUser />} />
                      <Route path="/update-unit/:unitId" element={<UpdateUnit />} />
                    </>
                  )}
                  <Route path="*" element={<Navigate to="/login" />} />
                </Routes>
              
            </Grid>
          </Container>
        </Box>

        <FooterComponent />
      </div>
    </BrowserRouter>
  );
}

export default App;
