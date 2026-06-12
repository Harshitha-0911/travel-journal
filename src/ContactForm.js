import React, { useState, useEffect } from 'react';
import axios from 'axios';

function ContactForm() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [previous, setPrevious] = useState(null);
  const [info, setInfo] = useState('');

  useEffect(() => {
    if (email) {
      axios.get(`http://localhost:5000/api/contact/${email}`, { withCredentials: true })
        .then(res => setPrevious(res.data))
        .catch(() => setPrevious(null));
    }
  }, [email]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/contact', { email, message }, { withCredentials: true });
      setInfo('✅ Message sent successfully');
      setMessage('');
      // Refresh previous
      const res = await axios.get(`http://localhost:5000/api/contact/${email}`, { withCredentials: true });
      setPrevious(res.data);
    } catch {
      setInfo('❌ Failed to send message');
    }
  };

  return (
  <div style={{
    paddingTop: '100px',
    paddingBottom: '50px',
    maxWidth: '600px',
    margin: '0 auto',
    fontFamily: 'Arial, sans-serif'
  }}>
    <h2 style={{ textAlign: 'center', color: '#1f3532' }}>Contact Form</h2>
    {info && <p style={{ textAlign: 'center', color: info.startsWith('✅') ? 'green' : 'red' }}>{info}</p>}

    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <input
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Your Email"
        required
        style={{ padding: '8px', fontSize: '1rem', borderRadius: '4px', border: '1px solid #ccc' }}
      />
      <textarea
        value={message}
        onChange={e => setMessage(e.target.value)}
        placeholder="Your Message"
        required
        style={{ padding: '8px', fontSize: '1rem', borderRadius: '4px', border: '1px solid #ccc', minHeight: '100px' }}
      />
      <button
        type="submit"
        style={{
          padding: '10px',
          fontSize: '1rem',
          backgroundColor: '#1f3532',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Send
      </button>
    </form>

    {previous && (
  <div style={{
    marginTop: '2rem',
    padding: '1rem',
    border: '1px solid #ddd',
    borderRadius: '8px',
    backgroundColor: '#fdfdfd',
    boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
  }}>
    <h4 style={{ color: '#1f3532', marginBottom: '1rem' }}>📬 Previous Conversation</h4>

    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* User Message Bubble */}
      <div style={{
        alignSelf: 'flex-start',
        maxWidth: '80%',
        backgroundColor: '#e3f2fd',
        color: '#0d47a1',
        padding: '10px 15px',
        borderRadius: '15px 15px 15px 0',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <strong>You:</strong><br />
        {previous.message}
      </div>

      {/* Admin Reply Bubble */}
      <div style={{
        alignSelf: 'flex-end',
        maxWidth: '80%',
        backgroundColor: previous.adminReply ? '#c8e6c9' : '#fff3cd',
        color: previous.adminReply ? '#1b5e20' : '#856404',
        padding: '10px 15px',
        borderRadius: '15px 15px 0 15px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        fontStyle: previous.adminReply ? 'normal' : 'italic'
      }}>
        <strong>Admin:</strong><br />
        {previous.adminReply || 'No reply yet'}
      </div>
    </div>
  </div>
)}

  </div>
);

}

export default ContactForm;
