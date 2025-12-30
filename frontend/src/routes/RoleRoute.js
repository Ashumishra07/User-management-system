import { Navigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import AccessDenied from '../pages/AccessDenied';

export default function RoleRoute({ children, role }) {
  const token = localStorage.getItem('token');

  // Not logged in → go to login
  if (!token) {
    return <Navigate to="/" />;
  }

  try {
    const decoded = jwtDecode(token);

    // Logged in but wrong role → show access denied
    if (decoded.role !== role) {
      return <AccessDenied />;
    }

    // Correct role → allow access
    return children;
  } catch {
    return <Navigate to="/" />;
  }
}
