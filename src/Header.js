import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Header.css';

export default function Header({ isAdmin }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear cookies if you want (if using JWT in cookie)
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container">
        <div className="logo">Travel Journal</div>
        <nav className="nav">
          <Link to="/home">Home</Link>
          <Link to="/register">Signup</Link>

         

          <button className="logout-button" onClick={handleLogout}>Logout</button>
        </nav>
      </div>
    </header>
  );
}
