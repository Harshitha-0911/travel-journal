import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './HomePage.css';

const HomePage = () => {
  const [entries, setEntries] = useState([]);
  const [filteredEntries, setFilteredEntries] = useState([]);
  const [search, setSearch] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [loading, setLoading] = useState(true);
  const [newComments, setNewComments] = useState({});
  const [showComments, setShowComments] = useState({}); // 👈 for dropdown

  useEffect(() => {
    const fetchEntries = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/entries/public');
        setEntries(res.data);
        setFilteredEntries(res.data);
      } catch (err) {
        console.error('Failed to fetch entries:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchEntries();
  }, []);

  const handleFilter = () => {
    let filtered = entries;

    if (search.trim()) {
      filtered = filtered.filter(entry =>
        entry.title.toLowerCase().includes(search.toLowerCase()) ||
        entry.location.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (startDate) {
      filtered = filtered.filter(entry => new Date(entry.date) >= new Date(startDate));
    }

    if (endDate) {
      filtered = filtered.filter(entry => new Date(entry.date) <= new Date(endDate));
    }

    setFilteredEntries(filtered);
  };

  const clearFilters = () => {
    setSearch('');
    setStartDate('');
    setEndDate('');
    setFilteredEntries(entries);
  };

  const handleLike = async (entryId) => {
    try {
      const token = localStorage.getItem('token');

      const response = await axios.post(
        `http://localhost:5000/api/entries/${entryId}/like`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const updated = filteredEntries.map(entry =>
        entry._id === entryId
          ? { ...entry, likes: Array(response.data.likes).fill('X') }
          : entry
      );

      setFilteredEntries(updated);
    } catch (err) {
      console.error('Like error:', err);
    }
  };

  const handleComment = async (entryId) => {
    try {
      const token = localStorage.getItem('token');

      const response = await axios.post(
        `http://localhost:5000/api/entries/${entryId}/comment`,
        { text: newComments[entryId] },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const updated = filteredEntries.map(entry =>
        entry._id === entryId
          ? { ...entry, comments: response.data.comments }
          : entry
      );

      setFilteredEntries(updated);
      setNewComments({ ...newComments, [entryId]: '' });
    } catch (err) {
      console.error('Comment error:', err);
    }
  };

  return (
    <div className="homepage">
      <h2>🌍 All Travel Entries</h2>

      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search by title or location"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
        <button onClick={handleFilter}>Filter</button>
        <button onClick={clearFilters} className="clear-btn">Clear</button>
      </div>

      {loading ? (
        <p className="loading-message">Loading entries...</p>
      ) : filteredEntries.length === 0 ? (
        <p className="no-results">No matching entries found.</p>
      ) : (
        <div className="entry-grid">
          {filteredEntries.map(entry => (
            <div key={entry._id} className="entry-card">
              {entry.image && (
                <img
                  src={`http://localhost:5000/uploads/${entry.image}`}
                  alt={entry.title}
                  className="entry-image"
                />
              )}
              <h3>{entry.title}</h3>
              <p><strong>📍 Location:</strong> {entry.location}</p>
              <p><strong>📅 Date:</strong> {entry.date}</p>
              <p>{entry.description}</p>

              {/* ❤️ Like Button */}
              <button onClick={() => handleLike(entry._id)} className="like-btn">
                ❤️ {entry.likes?.length || 0}
              </button>

              {/* 🔽 Toggle Comment Dropdown */}
              <button
                className="toggle-comment-btn"
                onClick={() =>
                  setShowComments(prev => ({
                    ...prev,
                    [entry._id]: !prev[entry._id]
                  }))
                }
              >
                {showComments[entry._id] ? 'Hide Comments' : 'Show Comments'}
              </button>

              {/* 💬 Comment Section - Dropdown */}
              {showComments[entry._id] && (
                <div className="comments-section">
                  <h4>💬 Comments:</h4>
                  {entry.comments?.length > 0 ? (
                    <ul>
                      {entry.comments.map((cmt, index) => (
                        <li key={index}>{cmt.text}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>No comments yet.</p>
                  )}
                  <input
                    type="text"
                    placeholder="Write a comment..."
                    value={newComments[entry._id] || ''}
                    onChange={(e) =>
                      setNewComments({ ...newComments, [entry._id]: e.target.value })
                    }
                  />
                  <button onClick={() => handleComment(entry._id)}>Post</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;
