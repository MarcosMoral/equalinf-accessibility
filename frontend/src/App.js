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
import CssBaseline from "@mui/material/CssBaseline";

const theme = createTheme({
  components: {
    MuiButtonBase: {
      defaultProps: {
        disableFocusRipple: true, // Evita la animación ondulante solo al usar teclado/foco
      },
    },
    MuiButton: {
      defaultProps: {
        disableFocusRipple: true, // Esto desactiva específicamente el óvalo blanco interno de foco en los botones
      },
      styleOverrides: {
        root: {
          "&.Mui-focusVisible": {
            outline: "2px solid #1957d2",
            outlineOffset: "2px",
          },                                //  ESTABLECER VARIABLES PARA CAMBIAR EN UN FUTURO
          "&.Mui-disabled": {
            color: "#595959",
            backgroundColor: "#E0E0E0"
          },
          "@media (forced-colors: active)": {
            border: "1px solid ButtonText",
          }
        },
        containedPrimary: {
          // Emparejamos el color de hover con el de focusVisible según la preferencia del usuario
          "&:hover, &.Mui-focusVisible": {
            backgroundColor: "#1565C0",
          },
          // WCAG 2.1 - SC 1.4.11 / SC 1.4.3 - Ajuste de Contraste Activo 
          // Un azul muy brillante + el blanco puro del Ripple = azul claro ilegible para texto (#FFFFFF).
          // Usamos un azul muy profundo y maximizado en saturación para que la resta de contraste resulte apta.
          "&:active": {
            backgroundColor: "#002BBB",
          }
        }
      }
    },
    MuiIconButton: {
      defaultProps: {
        disableFocusRipple: true, // Evitamos la neblina ondulada gris de teclado estática
      },
      styleOverrides: {
        root: {
          "&.Mui-focusVisible": {
            backgroundColor: "rgba(0, 0, 0, 0.04)",
          }
        },
        colorPrimary: {
          backgroundColor: "#1976d2",
          color: "#ffffff",
          "&:hover, &.Mui-focusVisible": { backgroundColor: "#1565C0" },
          "&:active": { backgroundColor: "#002BBB" },
          "&.Mui-disabled": { backgroundColor: "#d3d3d3", color: "#595959" },
        },
        colorError: {
          // Variantes destructivas o de borrado
          backgroundColor: "#d32f2f",
          color: "#ffffff",
          "&:hover, &.Mui-focusVisible": { backgroundColor: "#C62828" },
          "&:active": { backgroundColor: "#AA0000" },
          "&.Mui-disabled": { backgroundColor: "#d3d3d3", color: "#595959" },
        }
      }
    },
    MuiInputBase: {
      styleOverrides: {
        input: {
          "&::placeholder": {
            //opacity: 0.69, // para que sea igual que los encabezados de los textfield
            opacity: 0.62, // minimo para tener contraste con el fondo blanco
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          // WCAG 2.1 - SC 1.4.11 - Mejorar el contraste del borde interactivo (notchedOutline)
          "& .MuiOutlinedInput-notchedOutline": {
            // El color gris de Material UI por defecto falla el contraste 3:1
            borderColor: "#767676", // Asegura ratio >= 3:1 en estado natural
          },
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
      <Box
        component="main"
        sx={{ flexGrow: 1, backgroundColor: '#ebf5fb', py: 8, width: '100%' }}
      >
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

const PageTitleWrapper = ({ title, children }) => {
  React.useEffect(() => {
    document.title = title ? `${title} - eQualINF` : "eQualINF";
  }, [title]);
  return <>{children}</>;
};

const router = createBrowserRouter([
  {
    path: "/document-report",
    element: <PageTitleWrapper title="Informe de Documentos"><DocInform /></PageTitleWrapper>,
  },
  {
    path: "/evidence-report",
    element: <PageTitleWrapper title="Informe de Evidencias"><EviInform /></PageTitleWrapper>,
  },
  {
    path: "/indicator-report",
    element: <PageTitleWrapper title="Informe de Indicadores"><IndInform /></PageTitleWrapper>,
  },
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <PageTitleWrapper title="Inicio"><Home /></PageTitleWrapper>,
      },
      {
        path: "principalPage",
        element: <PageTitleWrapper title="Página Principal de SAICs"><PrincipalPage /></PageTitleWrapper>,
      },
      {
        path: "principalPageUser",
        element: <PageTitleWrapper title="Página Principal de SAICs de Usuario"><PrincipalPageUser /></PageTitleWrapper>,
      },
      {
        path: "login",
        element: <PageTitleWrapper title="Iniciar Sesión"><LoginPage /></PageTitleWrapper>,
      },
      {
        path: "profile",
        element: <PageTitleWrapper title="Perfil"><ProfilePage /></PageTitleWrapper>,
      },
      {
        path: "authorship",
        element: <PageTitleWrapper title="Autoría"><Authorship /></PageTitleWrapper>,
      },
      {
        path: "user/process-instance",
        element: <ProtectedUserRoute><PageTitleWrapper title="Gestión de instancias de un proceso"><ProcessInstancePage /></PageTitleWrapper></ProtectedUserRoute>,
      },
      {
        path: "elem-instance/:processId",
        element: <ProtectedUserRoute><PageTitleWrapper title="Cumplimentación de instancias de un proceso"><ElementInstance /></PageTitleWrapper></ProtectedUserRoute>,
      },
      {
        path: "register",
        element: <ProtectedAdminRoute><PageTitleWrapper title="Añadir Usuario"><AddUserPage /></PageTitleWrapper></ProtectedAdminRoute>,
      },
      {
        path: "addUnit",
        element: <ProtectedAdminRoute><PageTitleWrapper title="Añadir Unidad"><AddUnitPage /></PageTitleWrapper></ProtectedAdminRoute>,
      },
      {
        path: "addProcess",
        element: <ProtectedAdminRoute><PageTitleWrapper title="Añadir Proceso"><AddProcessPage /></PageTitleWrapper></ProtectedAdminRoute>,
      },
      {
        path: "addAttrib",
        element: <ProtectedAdminRoute><PageTitleWrapper title="Añadir Atributo"><AddAttribPage /></PageTitleWrapper></ProtectedAdminRoute>,
      },
      {
        path: "admin/user-management",
        element: <ProtectedAdminRoute><PageTitleWrapper title="Gestión de Usuarios"><UserManagementPage /></PageTitleWrapper></ProtectedAdminRoute>,
      },
      {
        path: "admin/unit-management",
        element: <ProtectedAdminRoute><PageTitleWrapper title="Gestión de Unidades"><UnitManagementPage /></PageTitleWrapper></ProtectedAdminRoute>,
      },
      {
        path: "admin/process-management",
        element: <ProtectedAdminRoute><PageTitleWrapper title="Gestión de Procesos"><ProcessManagementPage /></PageTitleWrapper></ProtectedAdminRoute>,
      },
      {
        path: "admin/attrib-management",
        element: <ProtectedAdminRoute><PageTitleWrapper title="Gestión de Atributos"><AttribManagementPage /></PageTitleWrapper></ProtectedAdminRoute>,
      },
      {
        path: "update-user/:userId",
        element: <ProtectedAdminRoute><PageTitleWrapper title="Actualizar Usuario"><UpdateUser /></PageTitleWrapper></ProtectedAdminRoute>,
      },
      {
        path: "update-unit/:unitId",
        element: <ProtectedAdminRoute><PageTitleWrapper title="Actualizar Unidad"><UpdateUnit /></PageTitleWrapper></ProtectedAdminRoute>,
      },
      {
        path: "process-inform/:processId",
        element: <ProtectedAdminRoute><PageTitleWrapper title="Información del Proceso"><ProcessInform /></PageTitleWrapper></ProtectedAdminRoute>,
      },
      {
        path: "update-process/:processId",
        element: <ProtectedAdminRoute><PageTitleWrapper title="Actualizar Proceso"><UpdateProcessPage /></PageTitleWrapper></ProtectedAdminRoute>,
      },
      {
        path: "update-attrib/:attributeId",
        element: <ProtectedAdminRoute><PageTitleWrapper title="Actualizar Atributo"><UpdateAttrib /></PageTitleWrapper></ProtectedAdminRoute>,
      },
      {
        path: "change-state-to-close",
        element: <ProtectedAdminRoute><PageTitleWrapper title="Cerrar Estado de SAIC"><ChangeStateToClosePage /></PageTitleWrapper></ProtectedAdminRoute>,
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
        <CssBaseline />
        <div className="App" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', minHeight: '100vh' }}>
          <RouterProvider router={router} />
        </div>
      </ThemeProvider>
    </DatabaseProvider>
  );
}

export default App;
