import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Header from './Header';
import './ViewEntries.css';

function AdminDashboard() {
  const [entries, setEntries] = useState([]);
  const [message, setMessage] = useState('');
  const [editEntryId, setEditEntryId] = useState(null);
  const [editData, setEditData] = useState({
    title: '',
    location: '',
    date: '',
    description: ''
  });

  useEffect(() => {
    fetchEntries();
  }, []);

  const fetchEntries = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/entries', { withCredentials: true });
      setEntries(res.data);
    } catch (error) {
      console.error('Error fetching entries:', error);
      setMessage('Failed to load entries.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/entries/${id}`, { withCredentials: true });
      setEntries(entries.filter(entry => entry._id !== id));
      setMessage('Entry deleted successfully.');
    } catch (error) {
      console.error('Delete failed:', error);
      setMessage('Failed to delete entry.');
    }
  };

  const handleDeleteComment = async (entryId, commentId) => {
    try {
      await axios.delete(`http://localhost:5000/api/entries/${entryId}/comment/${commentId}`, {
        withCredentials: true
      });
      const updated = entries.map(entry =>
        entry._id === entryId
          ? { ...entry, comments: entry.comments.filter(cmt => cmt._id !== commentId) }
          : entry
      );
      setEntries(updated);
      setMessage('Comment deleted successfully.');
    } catch (err) {
      console.error('Failed to delete comment:', err);
      setMessage('Error deleting comment.');
    }
  };

  const startEdit = (entry) => {
    setEditEntryId(entry._id);
    setEditData({
      title: entry.title,
      location: entry.location,
      date: entry.date,
      description: entry.description
    });
  };

  const handleChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value
    });
  };

  const submitEdit = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/entries/${id}`, editData, { withCredentials: true });
      setMessage('Entry updated successfully.');
      setEditEntryId(null);
      fetchEntries();
    } catch (err) {
      console.error('Edit failed:', err);
      setMessage('Failed to update entry.');
    }
  };

  return (
    <>
      <Header isAdmin={true} />
      <div className="admin-header">
        <h2>Admin Dashboard</h2>
        <nav>
          <a href="/admin-summary" className="admin-link">View</a>
          <a href="/contact" className="admin-link">Contact Form</a>
        </nav>
      </div>

      <div className="scrollable-container">
        <div className="view-entries-container">
          {message && <p className="info-message">{message}</p>}
          {entries.length === 0 ? (
            <p className="no-entries">No entries found.</p>
          ) : (
            entries.map(entry => (
              <div key={entry._id} className="entry-card">
                {entry.image && (
                  <img
                    src={`http://localhost:5000/uploads/${entry.image}`}
                    alt="Trip"
                    className="entry-image"
                  />
                )}
                <div className="entry-content">
                  {editEntryId === entry._id ? (
                    <>
                      <input name="title" value={editData.title} onChange={handleChange} />
                      <input name="location" value={editData.location} onChange={handleChange} />
                      <input name="date" value={editData.date} onChange={handleChange} />
                      <textarea name="description" value={editData.description} onChange={handleChange} />
                      <div className="buttons">
                        <button className="edit-btn" onClick={() => submitEdit(entry._id)}>✅ Save</button>
                        <button className="delete-btn" onClick={() => setEditEntryId(null)}>❌ Cancel</button>
                      </div>
                    </>
                  ) : (
                    <>
                      <h3>{entry.title}</h3>
                      <p><strong>📍 Location:</strong> {entry.location}</p>
                      <p><strong>📅 Date:</strong> {entry.date}</p>
                      <p><strong>👤 User:</strong> {entry.user || 'Unknown'}</p>
                      <p className="description">{entry.description}</p>

                      <p><strong>❤️ Likes:</strong> {entry.likes?.length || 0}</p>

                      {/* 💬 Show Comments with Delete */}
                      {entry.comments && entry.comments.length > 0 && (
                        <div className="admin-comments">
                          <h4>💬 Comments:</h4>
                          <ul>
                            {entry.comments.map((comment, idx) => (
                              <li key={idx}>
                                {comment.text}
                                <button
                                  onClick={() => handleDeleteComment(entry._id, comment._id)}
                                  className="delete-comment-btn"
                                >
                                  ❌
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="buttons">
                        <button className="delete-btn" onClick={() => handleDelete(entry._id)}>🗑 Delete</button>
                        <button className="edit-btn" onClick={() => startEdit(entry)}>✏️ Edit</button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}

export default AdminDashboard;
