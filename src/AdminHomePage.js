// src/components/AdminHomePage.js
import React from 'react';
import { useNavigate } from 'react-router-dom';

function AdminHomePage() {
  const navigate = useNavigate();

  const handleNavigate = (path) => {
    navigate(path);
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h1 style={styles.heading}>👋 Welcome Admin</h1>
        <p style={styles.subText}>Select a section to manage the application</p>
        <div style={styles.buttonContainer}>
          <button style={{ ...styles.button, backgroundColor: '#3A86FF' }} onClick={() => handleNavigate('/admin-summary')}>
            📊 Summary
          </button>
          <button style={{ ...styles.button, backgroundColor: '#8338EC' }} onClick={() => handleNavigate('/admin-contacts')}>
            ✉️ Contact Form
          </button>
          <button style={{ ...styles.button, backgroundColor: '#FF006E' }} onClick={() => handleNavigate('/admin-dashboard')}>
            Travel entries
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    background: 'linear-gradient(to right, #e0f7fa, #e1bee7)',
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'Segoe UI, sans-serif',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: '50px 40px',
    borderRadius: '16px',
    boxShadow: '0 12px 24px rgba(0, 0, 0, 0.1)',
    textAlign: 'center',
    maxWidth: '500px',
    width: '100%',
  },
  heading: {
    fontSize: '2.2rem',
    marginBottom: '10px',
    color: '#222',
  },
  subText: {
    color: '#666',
    fontSize: '1rem',
    marginBottom: '30px',
  },
  buttonContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  button: {
    padding: '15px 20px',
    fontSize: '1.1rem',
    color: '#fff',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    fontWeight: '600',
  }
};

export default AdminHomePage;
