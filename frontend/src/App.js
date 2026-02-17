import React from 'react';
import { createBrowserRouter, RouterProvider, Outlet, Navigate } from "react-router-dom";
import UserService from './components/service/UserService';
import { DatabaseProvider } from './context/DatabaseContext';
// import the common components
import Navbar from './components/common/Navbar';
import FooterComponent from './components/common/Footer';
import Authorship from './components/common/Authorship';
// import the main pages
import LoginPage from './components/auth/LoginPage';
import PrincipalPage from './components/SAICpage/PrincipalPage';
import PrincipalPageUser from './components/SAICpage/PrincipalPageUser';
import ChangeStateToClosePage from './components/SAICpage/ChangeStateToClosePage';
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
import UpdateProcessPage from './components/processpage/UpdateProcessPage';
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
import { Container, Box, Toolbar } from '@mui/material';
import Grid from '@mui/material/Grid2';
// import the page for managing process instances
import ProcessInstancePage from './components/instancepage/ProcessInstancePage';
import ElementInstance from './components/instancepage/ElementInstance';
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

const Layout = () => {
  return (
    <>
      <Navbar />
      <Toolbar />
      <Box sx={{ flexGrow: 1, backgroundColor: '#ebf5fb', py: 8, width: '100%' }}>
        <Container maxWidth={false}>
          <Grid
            container
            direction="column"
            justifyContent="flex-start"
            alignItems="stretch"
            sx={{ minHeight: '80vh' }}
          >
            <Outlet />
          </Grid>
        </Container>
      </Box>
      <FooterComponent />
    </>
  );
};

const Home = () => {
  return UserService.isAuthenticated() ? (
    UserService.isAdmin() ? <PrincipalPage /> : <PrincipalPageUser />
  ) : (
    <LoginPage />
  );
};

const ProtectedUserRoute = ({ children }) => {
  return (UserService.isAuthenticated() && localStorage.getItem('databaseName')) ? children : <Navigate to="/login" />;
};

const ProtectedAdminRoute = ({ children }) => {
  return (UserService.adminOnly() && localStorage.getItem('databaseName')) ? children : <Navigate to="/login" />;
};

const router = createBrowserRouter([
  {
    path: "/document-report",
    element: <DocInform />,
  },
  {
    path: "/evidence-report",
    element: <EviInform />,
  },
  {
    path: "/indicator-report",
    element: <IndInform />,
  },
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "principalPage",
        element: <PrincipalPage />,
      },
      {
        path: "principalPageUser",
        element: <PrincipalPageUser />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "profile",
        element: <ProfilePage />,
      },
      {
        path: "authorship",
        element: <Authorship />,
      },
      {
        path: "user/process-instance",
        element: <ProtectedUserRoute><ProcessInstancePage /></ProtectedUserRoute>,
      },
      {
        path: "elem-instance/:processId",
        element: <ProtectedUserRoute><ElementInstance /></ProtectedUserRoute>,
      },
      {
        path: "register",
        element: <ProtectedAdminRoute><AddUserPage /></ProtectedAdminRoute>,
      },
      {
        path: "addUnit",
        element: <ProtectedAdminRoute><AddUnitPage /></ProtectedAdminRoute>,
      },
      {
        path: "addProcess",
        element: <ProtectedAdminRoute><AddProcessPage /></ProtectedAdminRoute>,
      },
      {
        path: "addAttrib",
        element: <ProtectedAdminRoute><AddAttribPage /></ProtectedAdminRoute>,
      },
      {
        path: "admin/user-management",
        element: <ProtectedAdminRoute><UserManagementPage /></ProtectedAdminRoute>,
      },
      {
        path: "admin/unit-management",
        element: <ProtectedAdminRoute><UnitManagementPage /></ProtectedAdminRoute>,
      },
      {
        path: "admin/process-management",
        element: <ProtectedAdminRoute><ProcessManagementPage /></ProtectedAdminRoute>,
      },
      {
        path: "admin/attrib-management",
        element: <ProtectedAdminRoute><AttribManagementPage /></ProtectedAdminRoute>,
      },
      {
        path: "update-user/:userId",
        element: <ProtectedAdminRoute><UpdateUser /></ProtectedAdminRoute>,
      },
      {
        path: "update-unit/:unitId",
        element: <ProtectedAdminRoute><UpdateUnit /></ProtectedAdminRoute>,
      },
      {
        path: "process-inform/:processId",
        element: <ProtectedAdminRoute><ProcessInform /></ProtectedAdminRoute>,
      },
      {
        path: "update-process/:processId",
        element: <ProtectedAdminRoute><UpdateProcessPage /></ProtectedAdminRoute>,
      },
      {
        path: "update-attrib/:attributeId",
        element: <ProtectedAdminRoute><UpdateAttrib /></ProtectedAdminRoute>,
      },
      {
        path: "change-state-to-close",
        element: <ProtectedAdminRoute><ChangeStateToClosePage /></ProtectedAdminRoute>,
      },
      {
        path: "*",
        element: <Navigate to="/login" />,
      },
    ],
  },
]);

function App() {
  return (
    <DatabaseProvider>
      <ThemeProvider theme={theme}>
        <div className="App" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <RouterProvider router={router} />
        </div>
      </ThemeProvider>
    </DatabaseProvider>
  );
}

export default App;
