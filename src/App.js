import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from './components/common/Navbar';
import LoginPage from './components/auth/LoginPage';
import PrincipalPage from './components/SAICpage/PrincipalPage';
import AddUserPage from './components/userspage/AddUserPage';
import AddUnitPage from './components/unitpage/AddUnitPage';
import AddProcessPage from './components/processpage/AddProcessPage';
import AddAttribPage from './components/attributepage/AddAttribPage';
import FooterComponent from './components/common/Footer';
import UserService from './components/service/UserService';
import UpdateUser from './components/userspage/UpdateUser';
import UpdateUnit from './components/unitpage/UpdateUnit';
import UpdateProcess from './components/processpage/UpdateProcess';
import UpdateAttrib from './components/attributepage/UpdateAttrib';
import UserManagementPage from './components/userspage/UserManagementPage';
import UnitManagementPage from './components/unitpage/UnitManagementPage';
import ProcessManagementPage from './components/processpage/ProcessManagementPage';
import AttribManagementPage from './components/attributepage/AttribManagementPage';
import ProfilePage from './components/auth/ProfilePage';
import { Container, Box } from '@mui/material'; // Import Material UI components
import Grid from '@mui/material/Grid2';

function App() {
  return (
    <BrowserRouter>
      <div className="App" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Navbar />

        <Box sx={{ flexGrow: 1, backgroundColor: '#ebf5fb', py: 4, width: '100%' }}>  {/* Fondo de color pastel */}
          <Container maxWidth={false}>
            <Grid
              container
              direction="column"
              justifyContent="center"
              alignItems="center"
              sx={{ minHeight: '80vh' }}
            >
              <Routes>
                {UserService.isAuthenticated ? (<Route exact path="/" element={<PrincipalPage />} />) : (<Route exact path="/" element={<LoginPage />} />)}
                <Route exact path="/principalPage" element={<PrincipalPage />} />
                <Route exact path="/login" element={<LoginPage />} />
                <Route path="/profile" element={<ProfilePage />} />

                {/* Check if user is authenticated and admin before rendering admin-only routes */}
                {(UserService.adminOnly() && localStorage.getItem('databaseName')) && (
                  <>
                    <Route path="/register" element={<AddUserPage />} />
                    <Route path="/addUnit" element={<AddUnitPage />} />
                    <Route path="/addProcess" element={<AddProcessPage />} />
                    <Route path="/addAttrib" element={<AddAttribPage />} />
                    <Route path="/admin/user-management" element={<UserManagementPage />} />
                    <Route path="/admin/unit-management" element={<UnitManagementPage />} />
                    <Route path="/admin/process-management" element={<ProcessManagementPage />} />
                    <Route path="/admin/attrib-management" element={<AttribManagementPage />} />
                    <Route path="/update-user/:userId" element={<UpdateUser />} />
                    <Route path="/update-unit/:unitId" element={<UpdateUnit />} />
                    <Route path="/update-process/:processId" element={<UpdateProcess />} />
                    <Route path="/update-attrib/:attributeId" element={<UpdateAttrib />} />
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
