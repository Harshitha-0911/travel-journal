import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from './Header';
import './ViewEntries.css';

function ViewEntries() {
  const [entries, setEntries] = useState([]);
  const [message, setMessage] = useState('');
  const [showComments, setShowComments] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEntries = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/entries', { withCredentials: true });
        setEntries(res.data);
      } catch (error) {
        console.error('Error fetching entries:', error);
        setMessage('Failed to load entries.');
      }
    };
    fetchEntries();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/entries/${id}`);
      setEntries(entries.filter(entry => entry._id !== id));
      setMessage('Entry deleted successfully.');
    } catch (error) {
      console.error('Delete failed:', error);
      setMessage('Failed to delete entry.');
    }
  };

  const handleEdit = (id) => {
    navigate(`/edit/${id}`);
  };

  return (
    <>
      <Header />
      <div className="scrollable-container">
        <div className="view-entries-container">
          <h2>Your Travel Entries</h2>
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
                  <h3>{entry.title}</h3>
                  <p><strong>📍 Location:</strong> {entry.location}</p>
                  <p><strong>📅 Date:</strong> {entry.date}</p>
                  <p className="description">{entry.description}</p>
                  <p><strong>❤️ Likes:</strong> {entry.likes?.length || 0}</p>
                  {/* 💬 Toggle Comments */}
                  <button
                    className="toggle-comment-btn"
                    onClick={() =>
                      setShowComments(prev => ({ ...prev, [entry._id]: !prev[entry._id] }))
                    }
                  >
                    {showComments[entry._id] ? 'Hide Comments' : 'Show Comments'}
                  </button>

                  {/* 💬 Dropdown Comments */}
                  {showComments[entry._id] && (
                    <div className="comments-section">
                      <h4>💬 Comments:</h4>
                      {entry.comments?.length > 0 ? (
                        <ul>
                          {entry.comments.map((cmt, idx) => (
                            <li key={idx}>{cmt.text}</li>
                          ))}
                        </ul>
                      ) : (
                        <p>No comments yet.</p>
                      )}
                    </div>
                  )}

                  <div className="buttons">
                    <button className="delete-btn" onClick={() => handleDelete(entry._id)}>🗑 Delete</button>
                    <button className="edit-btn" onClick={() => handleEdit(entry._id)}>✏️ Edit</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}

export default ViewEntries;
