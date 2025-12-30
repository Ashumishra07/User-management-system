import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function UserDashboard() {
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const fetchUser = async () => {
    try {
      const res = await api.get('/users/me');
      setUser(res.data);
      setFullName(res.data.fullName);
      setEmail(res.data.email);
    } catch {
      setError('Failed to load user data');
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      const res = await api.put('/users/me', { fullName, email });
      setUser(res.data);
      setEditMode(false);
      setMessage('Profile updated successfully');
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    }
  };

  return (
    <div className="page-container">
      <div className="dashboard-card">
        <h2>User Dashboard</h2>

        {error && <p className="error">{error}</p>}
        {message && <p className="success">{message}</p>}

        {!user ? (
          <p>Loading...</p>
        ) : editMode ? (
          <form onSubmit={handleUpdate}>
            <div>
              <label>Full Name</label>
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            <div>
              <label>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <br />

            <button type="submit" className="success-btn">
              Save
            </button>
            <button
              type="button"
              className="danger-btn"
              onClick={() => setEditMode(false)}
              style={{ marginLeft: '10px' }}
            >
              Cancel
            </button>
          </form>
        ) : (
          <>
            <p><strong>Name:</strong> {user.fullName}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Role:</strong> {user.role}</p>
            <p><strong>Status:</strong> {user.status}</p>

            <button
              className="success-btn"
              onClick={() => setEditMode(true)}
            >
              Edit Profile
            </button>
          </>
        )}
      </div>
    </div>
  );
}
