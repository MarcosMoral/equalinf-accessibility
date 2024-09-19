import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from './components/common/Navbar';
import LoginPage from './components/auth/LoginPage';
import PrincipalPage from './components/userspage/PrincipalPage';
import RegistrationPage from './components/auth/RegistrationPage';
import AddUnitPage from './components/unitpage/AddUnitPage';
import FooterComponent from './components/common/Footer';
import UserService from './components/service/UserService';
import UpdateUser from './components/userspage/UpdateUser';
import UpdateUnit from './components/unitpage/UpdateUnit';
import UserManagementPage from './components/userspage/UserManagementPage';
import UnitManagementPage from './components/unitpage/UnitManagementPage';
import ProfilePage from './components/userspage/ProfilePage';




function App() {

  return (
    <BrowserRouter>
      <div className="App">
        <Navbar />
        <div className="content">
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
        </div>
        <FooterComponent />
      </div>
    </BrowserRouter>
  );
}


/*
import { FormDemo } from "./FormDemo";
function App() {
  return (
    <div>
      <FormDemo />
    </div>
  );
}
*/

export default App;
