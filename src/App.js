// src/App.js
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import UserService from './components/service/UserService';
// import the common components
import Navbar from './components/common/Navbar';
import FooterComponent from './components/common/Footer';
// import the main pages
import LoginPage from './components/auth/LoginPage';
import PrincipalPage from './components/SAICpage/PrincipalPage';
import PrincipalPageUser from './components/SAICpage/PrincipalPageUser';
import ProfilePage from './components/auth/ProfilePage';
// import the pages for adding new users, units, processes, and attributes
import AddUserPage from './components/userspage/AddUserPage';
import AddUnitPage from './components/unitpage/AddUnitPage';
import AddProcessPage from './components/processpage/AddProcessPage';
import AddAttribPage from './components/attributepage/AddAttribPage';
// import the pages for updating users, units, processes, and attributes
import UpdateUser from './components/userspage/UpdateUser';
import UpdateUnit from './components/unitpage/UpdateUnit';
import ProcessInform from './components/processpage/ProcessInform';
import UpdateAttrib from './components/attributepage/UpdateAttrib';
// import the pages for managing users, units, processes, and attributes
import UserManagementPage from './components/userspage/UserManagementPage';
import UnitManagementPage from './components/unitpage/UnitManagementPage';
import AttribManagementPage from './components/attributepage/AttribManagementPage';
import ProcessManagementPage from './components/processpage/ProcessManagementPage';
// import the page for generating element reports
import DocInform from './components/processpage/elements/documents/DocInform';
import EviInform from './components/processpage/elements/evidences/EviInform';
import IndInform from './components/processpage/elements/indicators/IndInform';
// imports for styled components
import { Container, Box } from '@mui/material';
import Grid from '@mui/material/Grid2';
// import the page for managing process instances
import ProcessInstancePage from './components/instancepage/ProcessInstancePage';
import ProcessInstancePageAdmin from './components/instancepage/ProcessInstancePageAdmin';
import ElementInstance from './components/instancepage/ElementInstance';
import ElementInstanceAdmin from './components/instancepage/ElementInstanceAdmin';
import { createTheme, ThemeProvider } from "@mui/material/styles";

const theme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          "&.Mui-disabled": {
            color: "#595959",
            backgroundColor: "#E0E0E0"
          }
        }
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          "&.Mui-disabled": {
            backgroundColor: "#F0F0F0",
            "& .MuiOutlinedInput-input": {
              color: "#595959",
              WebkitTextFillColor: "#595959",
            },
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "#595959",
            },
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          "&.Mui-disabled": {
            color: "#595959",
          },
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <div className="App" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Routes>
            <Route
              path="/document-report"
              element={<DocInform />}
            />
            <Route
              path="/evidence-report"
              element={<EviInform />}
            />
            <Route
              path="/indicator-report"
              element={<IndInform />}
            />
            <Route
              path="*"
              element={
                <>
                  <Navbar />
                  <Box sx={{ flexGrow: 1, backgroundColor: '#ebf5fb', py: 4, width: '100%' }}>
                    <Container maxWidth={false}>
                      <Grid
                        container
                        direction="column"
                        justifyContent="center"
                        alignItems="center"
                        sx={{ minHeight: '80vh' }}
                      >
                        <Routes>
                          {UserService.isAuthenticated() ? (
                            UserService.isAdmin() ? (
                              <Route exact path="/" element={<PrincipalPage />} />
                            ) : (
                              <Route exact path="/" element={<PrincipalPageUser />} />)
                          ) : (
                            <Route exact path="/" element={<LoginPage />} />
                          )}
                          <Route exact path="/principalPage" element={<PrincipalPage />} />
                          <Route exact path="/principalPageUser" element={<PrincipalPageUser />} />

                          {(UserService.isAuthenticated() && localStorage.getItem('databaseName')) && (
                            <>
                              <Route path="/user/process-instance" element={<ProcessInstancePage />} />
                              <Route path="/elem-instance/:processId" element={<ElementInstance />} />
                            </>
                          )}

                          <Route exact path="/login" element={<LoginPage />} />
                          <Route path="/profile" element={<ProfilePage />} />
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
                              <Route path="/process-inform/:processId" element={<ProcessInform />} />
                              <Route path="/update-attrib/:attributeId" element={<UpdateAttrib />} />

                              <Route path="/admin/process-instance" element={<ProcessInstancePageAdmin />} />
                              <Route path="/elem-instance-admin/:processId" element={<ElementInstanceAdmin />} />
                            </>
                          )}

                          <Route path="*" element={<Navigate to="/login" />} />
                        </Routes>
                      </Grid>
                    </Container>
                  </Box>
                  <FooterComponent />
                </>
              }
            />
          </Routes>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;