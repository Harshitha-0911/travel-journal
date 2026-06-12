import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import './CreateEntry.css';

function CreateEntry() {
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const navigate = useNavigate();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('title', title);
    formData.append('location', location);
    formData.append('date', date);
    formData.append('description', description);
    if (image) formData.append('image', image);

    try {
      const res = await axios.post('http://localhost:5000/api/entries', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        withCredentials: true, 
      });

      if (res.status === 201 || res.status === 200) {
        setMessage('Entry saved successfully!');
        setIsError(false);
        setTitle('');
        setLocation('');
        setDate('');
        setDescription('');
        setImage(null);
        setPreview(null);

        navigate('/view'); 
      } else {
        throw new Error('Failed to save entry');
      }
    } catch (err) {
      console.error(err);
      setMessage('Failed to save entry');
      setIsError(true);
    }
  };

  return (
    <>
      <Header />
      <div className="entry-container">
        <form className="entry-form" onSubmit={handleSubmit}>
          <h2>Add Travel Entry</h2>
          <div style={{ textAlign: 'right', marginBottom: '10px' }}>
  <button
    type="button"
    onClick={() => navigate('/view')}
    style={{
      backgroundColor: '#1f3532',
      color: '#fff',
      padding: '8px 16px',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer'
    }}
  >
    📂 View Entries
  </button>
</div>

          {message && (
            <p className={`message ${isError ? 'error' : 'success'}`}>
              {message}
            </p>
          )}
          <input
            type="text"
            placeholder="Trip Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
          <textarea
            placeholder="Describe your journey..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={5}
            required
          ></textarea>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />
          {preview && (
            <img
              src={preview}
              alt="Preview"
              style={{
                maxWidth: '100%',
                marginTop: '10px',
                borderRadius: '10px',
              }}
            />
          )}
          <button type="submit">Save Entry</button>
        </form>
      </div>
    </>
  );
}

export default CreateEntry;
