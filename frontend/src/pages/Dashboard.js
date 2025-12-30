import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users');
      setUsers(res.data);
      setError('');
    } catch (err) {
      setError('Admin access required');
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const updateStatus = async (id, status) => {
    const confirmAction = window.confirm(
      `Are you sure you want to ${
        status === 'active' ? 'activate' : 'deactivate'
      } this user?`
    );

    if (!confirmAction) return;

    try {
      await api.patch(`/users/${id}/status`, { status });
      setMessage(
        `User ${status === 'active' ? 'activated' : 'deactivated'} successfully`
      );
      fetchUsers();
    } catch (err) {
      setError('Failed to update user status');
    }
  };

  return (
    <div className="page-container">
      <div className="dashboard-card">
        <h2>Admin Dashboard</h2>

        {error && <p className="error">{error}</p>}
        {message && <p className="success">{message}</p>}

        <table className="user-table">
          <thead>
            <tr>
              <th>Email</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.email}</td>
                <td>
                  <span
                    className={
                      user.status === 'active' ? 'active' : 'inactive'
                    }
                  >
                    {user.status}
                  </span>
                </td>
                <td>
                  {user.status === 'active' ? (
                    <button
                      className="danger-btn"
                      onClick={() => updateStatus(user._id, 'inactive')}
                    >
                      Deactivate
                    </button>
                  ) : (
                    <button
                      className="success-btn"
                      onClick={() => updateStatus(user._id, 'active')}
                    >
                      Activate
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
