import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Header from './Header';
import './AdminSummary.css';

function AdminSummary() {
  const [summary, setSummary] = useState({});
  const [users, setUsers] = useState([]);
  const [editUserId, setEditUserId] = useState(null);
  const [editForm, setEditForm] = useState({ username: '', email: '', role: 'user' });
  const [message, setMessage] = useState('');

  // Fetch summary and users on load
  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/admin/summary', { withCredentials: true });
        setSummary(res.data);
      } catch (error) {
        console.error('Failed to load summary', error);
      }
    };

    const fetchUsers = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/admin/users', { withCredentials: true });
        setUsers(res.data);
      } catch (error) {
        console.error('Failed to load users', error);
      }
    };

    fetchSummary();
    fetchUsers();
  }, []);

  // Delete user
  const handleDelete = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;

    try {
      await axios.delete(`http://localhost:5000/api/admin/users/${userId}`, { withCredentials: true });
      setUsers(users.filter(user => user._id !== userId));
      setMessage('User deleted successfully.');
    } catch (error) {
      console.error('Delete failed', error);
      setMessage('Failed to delete user.');
    }
  };

  // Start editing
  const handleEditClick = (user) => {
    setEditUserId(user._id);
    setEditForm({ username: user.username, email: user.email, role: user.role || 'user' });
  };

  // Handle input changes
  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  // Save edited user
  const handleSaveEdit = async (userId) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/admin/users/${userId}`,
        editForm,
        { withCredentials: true }
      );

      // Update user in local state immediately
      const updatedUsers = users.map((user) =>
        user._id === userId ? res.data : user
      );
      setUsers(updatedUsers);
      setEditUserId(null);
      setMessage('User updated successfully.');
    } catch (error) {
      console.error('Update failed', error);
      setMessage('Failed to update user.');
    }
  };

  return (
    <>
      <Header isAdmin={true} />
      <div className="admin-summary-container">
        <h2>📊 Admin Summary</h2>

        <div className="summary-cards">
          <div className="card">👤 Total Users: {summary.totalUsers || 0}</div>
          <div className="card">📝 Total Entries: {summary.totalEntries || 0}</div>
        </div>

        {message && <p className="info-message">{message}</p>}

        <h3>👥 All Users</h3>
        {users.length === 0 ? (
          <p>No users found.</p>
        ) : (
          <table className="user-table">
            <thead>
              <tr>
                <th>Username</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user._id}>
                  <td>
                    {editUserId === user._id ? (
                      <input
                        type="text"
                        name="username"
                        value={editForm.username}
                        onChange={handleEditChange}
                      />
                    ) : (
                      user.username
                    )}
                  </td>
                  <td>
                    {editUserId === user._id ? (
                      <input
                        type="email"
                        name="email"
                        value={editForm.email}
                        onChange={handleEditChange}
                      />
                    ) : (
                      user.email
                    )}
                  </td>
                  <td>
                    {editUserId === user._id ? (
                      <select name="role" value={editForm.role} onChange={handleEditChange}>
                        <option value="user">user</option>
                        <option value="admin">admin</option>
                      </select>
                    ) : (
                      user.role
                    )}
                  </td>
                  <td>
                    {editUserId === user._id ? (
                      <button className="save-btn" onClick={() => handleSaveEdit(user._id)}>
                        💾 Save
                      </button>
                    ) : (
                      <button className="edit-btn" onClick={() => handleEditClick(user)}>
                        ✏️ Edit
                      </button>
                    )}
                    <button className="delete-btn" onClick={() => handleDelete(user._id)}>
                      🗑 Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

export default AdminSummary;
