import React from 'react';
import { useNavigate } from 'react-router-dom';

const UserDashboard = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Welcome Back, Traveler! 🌍</h1>
        <p style={styles.subheading}>What would you like to do today?</p>

        <div style={styles.buttonGroup}>
          <button style={styles.button} onClick={() => navigate('/create')}>
            ➕ Create New Entry
          </button>
          <button style={styles.buttonOutline} onClick={() => navigate('/view')}>
            📖 View Entries
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #e0f7fa, #80deea)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: `'Segoe UI', Tahoma, Geneva, Verdana, sans-serif`,
    padding: '20px',
  },
  card: {
    background: '#ffffff',
    padding: '40px 60px',
    borderRadius: '16px',
    boxShadow: '0 12px 25px rgba(0, 0, 0, 0.15)',
    textAlign: 'center',
    maxWidth: '600px',
    width: '100%',
  },
  heading: {
    fontSize: '2.5rem',
    marginBottom: '10px',
    color: '#006064',
  },
  subheading: {
    fontSize: '1.2rem',
    color: '#4f4f4f',
    marginBottom: '30px',
  },
  buttonGroup: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    flexWrap: 'wrap',
  },
  button: {
    backgroundColor: '#848f90ff',
    color: '#ffffff',
    padding: '12px 24px',
    border: 'none',
    borderRadius: '8px',
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'background 0.3s',
  },
  buttonOutline: {
    backgroundColor: '#ffffff',
    color: '#788080ff',
    padding: '12px 24px',
    border: '2px solid #006064',
    borderRadius: '8px',
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'all 0.3s',
  },
};



export default UserDashboard;
