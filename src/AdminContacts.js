import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Header from './Header';

function AdminContacts() {
  const [contacts, setContacts] = useState([]);
  const [message, setMessage] = useState('');
  const [replies, setReplies] = useState({}); // Track reply inputs by contact ID

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/contact', { withCredentials: true });
        setContacts(res.data);
      } catch (err) {
        console.error(err);
        setMessage('❌ Failed to load contact messages');
      }
    };

    fetchContacts();
  }, []);

  const handleReplyChange = (id, text) => {
    setReplies(prev => ({ ...prev, [id]: text }));
  };

  const handleReply = async (id) => {
    const replyText = replies[id] || '';
    if (!replyText.trim()) {
      setMessage('⚠️ Reply cannot be empty');
      return;
    }

    try {
      const res = await axios.put(
        `http://localhost:5000/api/contact/reply/${id}`,
        { adminReply: replyText },
        { withCredentials: true }
      );

      // Update the contact with the server's updated data
      setContacts(contacts.map(c => c._id === id ? res.data.updated : c));
      setReplies(prev => ({ ...prev, [id]: '' }));
      setMessage('✅ Reply sent');
    } catch (err) {
      console.error(err);
      setMessage('❌ Failed to send reply');
    }
  };

  return (
    <>
      <Header isAdmin={true} />
      <div style={{ maxWidth: '900px', margin: '100px auto', padding: '1rem' }}>
        <h2>Contact Messages</h2>
        {message && <p>{message}</p>}
        {contacts.length === 0 ? (
          <p>No contact messages found.</p>
        ) : (
          contacts.map(contact => (
            <div key={contact._id} style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
              <p><strong>Email:</strong> {contact.email}</p>
              <p><strong>Message:</strong> {contact.message}</p>
              <p><strong>Date:</strong> {new Date(contact.createdAt).toLocaleString()}</p>
              <p><strong>Reply:</strong> {contact.adminReply || 'No reply yet'}</p>
              <div style={{ marginTop: '0.5rem' }}>
                <input
                  type="text"
                  placeholder="Write reply"
                  value={replies[contact._id] || ''}
                  onChange={(e) => handleReplyChange(contact._id, e.target.value)}
                  style={{ width: '70%', padding: '0.4rem', marginRight: '0.5rem' }}
                />
                <button
                  onClick={() => handleReply(contact._id)}
                  style={{ padding: '0.4rem 0.8rem', background: '#1f3532', color: '#fff', border: 'none', borderRadius: '5px' }}
                >
                  Send Reply
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default AdminContacts;
