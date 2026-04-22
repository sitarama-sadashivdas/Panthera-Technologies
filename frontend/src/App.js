import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import EmployeeDashboard from './pages/EmployeeDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ApplyLeavePage from './pages/ApplyLeavePage';
import LeaveHistoryPage from './pages/LeaveHistoryPage';
import ManageEmployeesPage from './pages/ManageEmployeesPage';
import ManageRequestsPage from './pages/ManageRequestsPage';
import ProfilePage from './pages/ProfilePage';
import PrivateRoute from './components/PrivateRoute';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route path="/employee" element={<PrivateRoute role="employee"><EmployeeDashboard /></PrivateRoute>} />
      <Route path="/apply" element={<PrivateRoute role="employee"><ApplyLeavePage /></PrivateRoute>} />
      <Route path="/history" element={<PrivateRoute role="employee"><LeaveHistoryPage /></PrivateRoute>} />
      <Route path="/profile" element={<PrivateRoute><ProfilePage /></PrivateRoute>} />

      <Route path="/admin" element={<PrivateRoute role="admin"><AdminDashboard /></PrivateRoute>} />
      <Route path="/admin/requests" element={<PrivateRoute role="admin"><ManageRequestsPage /></PrivateRoute>} />
      <Route path="/admin/employees" element={<PrivateRoute role="admin"><ManageEmployeesPage /></PrivateRoute>} />

      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
