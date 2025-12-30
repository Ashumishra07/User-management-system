import { Link, useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  let role = null;
  if (token) {
    try {
      role = jwtDecode(token).role;
    } catch {}
  }

  const logout = () => {
  localStorage.removeItem('token');
  window.location.href = '/';
};


  return (
    <nav>
      {!token && (
        <>
          <Link to="/">Login</Link>
          <Link to="/signup">Signup</Link>
        </>
      )}

      {token && role === 'admin' && (
        <>
          <Link to="/admin">Admin Dashboard</Link>
          <button onClick={logout}>Logout</button>
        </>
      )}

      {/* {token && role === 'user' && (
        <>
          <Link to="/user">User Dashboard</Link>
          <button onClick={logout}>Logout</button>
        </>
      )} */}
          {token && (
              <>
                  <Link to="/admin">Admin</Link>
                  <Link to="/user">User Dashboard</Link>
                  <button onClick={logout}>Logout</button>
              </>
          )}

    </nav>
  );
}
