import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>VEEHA.ai</h3>
            <p>AI-Powered Smart Loan Consultant</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/emi-calculator">EMI Calculator</a></li>
              <li><a href="/login">Login</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>Email: contact@veeha.ai</p>
            <p>Phone: +91 8605453812</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 VEEHA.ai. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;