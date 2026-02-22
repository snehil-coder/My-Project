// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";

// Layouts
import MainLayout from "./layout/MainLayout.jsx";
import AdminLayout from "./layout/AdminLayout.jsx";

// Pages
import Home from "./pages/Home.jsx";
import Explore from "./pages/Explore.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import AdminPanel from "./pages/AdminPanel.jsx";

// Protected Route wrapper (optional)
import useAuth from "./hooks/useAuth.js";

const ProtectedRoute = ({ children, role }) => {
  const { user } = useAuth();

  if (!user) {
    return <Login />; // redirect to login if not logged in
  }

  if (role && user.role !== role) {
    return <Home />; // redirect if user role doesn't match
  }

  return children;
};

export default function App() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<MainLayout><Home /></MainLayout>} />
      <Route path="/explore" element={<MainLayout><Explore /></MainLayout>} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Student Dashboard */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute role="student">
            <MainLayout><Dashboard /></MainLayout>
          </ProtectedRoute>
        }
      />

      {/* Admin Panel */}
      <Route
        path="/admin/*"
        element={
          <ProtectedRoute role="admin">
            <AdminLayout><AdminPanel /></AdminLayout>
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<MainLayout><Home /></MainLayout>} />
    </Routes>
  );
}