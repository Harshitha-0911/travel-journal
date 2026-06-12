import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import Header from './Header';

export default function Register() {
  const [username, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    if (password !== confirm) {
      setError('Passwords do not match');
      return;
    }
    try {
      const res = await axios.post('http://localhost:5000/api/users/register', {
        username,
        email,
        password
      });
      
      
      navigate('/');
      
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <>
      <Header />
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: 'calc(100vh - 80px)', 
          paddingTop: '80px'
        }}
      >
        <form
          onSubmit={handleSubmit}
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: '320px',
            padding: '2rem',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            borderRadius: '8px'
          }}
        >
          <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>Sign Up</h2>
          {error && (
            <p style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>
              {error}
            </p>
          )}
          <input
            type="text"
            placeholder="username"
            value={username}
            onChange={e => setUserName(e.target.value)}
            required
            style={{ marginBottom: '0.75rem', padding: '0.5rem' }}
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            style={{ marginBottom: '0.75rem', padding: '0.5rem' }}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            style={{ marginBottom: '0.75rem', padding: '0.5rem' }}
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirm}
            onChange={e => setConfirm(e.target.value)}
            required
            style={{ marginBottom: '1rem', padding: '0.5rem' }}
          />
          <button
            type="submit"
            style={{
              padding: '0.75rem',
              border: 'none',
              borderRadius: '4px',
              backgroundColor:'#1f3532',
              cursor: 'pointer'
            }}
          >
            Register
          </button>
          <p style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.9rem' }}>
            Already have an account? <Link to="/">Log In</Link>
          </p>
        </form>
      </div>
    </>
  );
}
