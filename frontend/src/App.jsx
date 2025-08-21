// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Recent from "./pages/Recent";
import Starred from "./pages/Starred";
import Trash from "./pages/Trash";
import FilePreview from "./pages/FilePreview";
import Settings from "./pages/Settings";

function AppRoutes() {
  const { user, loading } = React.useContext(AuthContext);

  if (loading) return <div>Loading...</div>;

  return (
    <Routes>
      <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
      <Route path="/" element={user ? <Dashboard /> : <Navigate to="/login" />} />
      <Route path="/recent" element={user ? <Recent /> : <Navigate to="/login" />} />
      <Route path="/starred" element={user ? <Starred /> : <Navigate to="/login" />} />
      <Route path="/trash" element={user ? <Trash /> : <Navigate to="/login" />} />
      <Route path="/file/:id" element={user ? <FilePreview /> : <Navigate to="/login" />} />
      <Route path="/settings" element={user ? <Settings /> : <Navigate to="/login" />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}
