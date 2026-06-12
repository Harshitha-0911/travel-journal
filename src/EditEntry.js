import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from './Header';
import './CreateEntry.css';

function EditEntry() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [entry, setEntry] = useState({
    title: '',
    location: '',
    date: '',
    description: ''
  });
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchEntry = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/entries/${id}`);
        setEntry(res.data);
      } catch (err) {
        console.error(err);
        setMessage('Failed to load entry');
      }
    };
    fetchEntry();
  }, [id]);

  const handleChange = (e) => {
    setEntry({ ...entry, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', entry.title);
    formData.append('location', entry.location);
    formData.append('date', entry.date);
    formData.append('description', entry.description);
    if (image) formData.append('image', image);

    try {
      await axios.put(`http://localhost:5000/api/entries/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      navigate('/view');
    } catch (err) {
      console.error(err);
      setMessage('Failed to update entry');
    }
  };

  return (
    <>
      <Header />
      <div className="entry-container">
        <form className="entry-form" onSubmit={handleSubmit}>
          <h2>Edit Travel Entry</h2>
          {message && <p className="message">{message}</p>}
          <input
            type="text"
            name="title"
            value={entry.title}
            onChange={handleChange}
            placeholder="Trip Title"
            required
          />
          <input
            type="text"
            name="location"
            value={entry.location}
            onChange={handleChange}
            placeholder="Location"
            required
          />
          <input
            type="date"
            name="date"
            value={entry.date}
            onChange={handleChange}
            required
          />
          <textarea
            name="description"
            value={entry.description}
            onChange={handleChange}
            placeholder="Describe your journey..."
            rows={5}
            required
          ></textarea>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
          />
          <button type="submit">Update Entry</button>
        </form>
      </div>
    </>
  );
}

export default EditEntry;