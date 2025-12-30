import { BrowserRouter, Routes, Route } from 'react-router-dom';
// Application routes and role-based navigation

import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';          // Admin Dashboard
import UserDashboard from './pages/UserDashboard';  // User Dashboard
import AccessDenied from './pages/AccessDenied';

import Navbar from './components/navbar';
import RoleRoute from './routes/RoleRoute';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Admin route */}
        <Route
          path="/admin"
          element={
            <RoleRoute role="admin">
              <Dashboard />
            </RoleRoute>
          }
        />

        {/* User route */}
        <Route
          path="/user"
          element={
            <RoleRoute role="user">
              <UserDashboard />
            </RoleRoute>
          }
        />

        {/* Explicit access denied route (optional direct access) */}
        <Route path="/access-denied" element={<AccessDenied />} />
      </Routes>
    </BrowserRouter>
  );
}
