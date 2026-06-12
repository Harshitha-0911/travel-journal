import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        
        <div className="footer__copy">
          &copy; {new Date().getFullYear()} Travel Journal. All rights reserved.
        </div>
        <a href="/contact" className="footer-link">Contact Us</a>
      </div>
    </footer>
  );
}
