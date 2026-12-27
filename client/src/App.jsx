import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import axios from "axios";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Home from "./pages/Home";
import AuthPage from "./pages/AuthPage";  // ✅ Public
import CVs from "./pages/CVs";  // ✅ Public
import Recommondation from "./pages/Recommondation";  // ✅ Public
import Dashboard from "./pages/Dashboard";  // ✅ Public

const App = () => {

  

  return (
    <Router>
      <Routes>
        {/* ✅ Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login  />} />
        <Route path="/signup" element={<SignUp  />} />
        <Route path="/AuthPage" element={<AuthPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/CVs" element={<CVs />} />
        <Route path="/Recommondation" element={<Recommondation />} />

        {/* Default Redirect for Unauthorized Users */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default App;
