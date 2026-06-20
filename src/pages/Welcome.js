import React from 'react';
import { useNavigate } from 'react-router-dom';
import './pages.css';

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="welcome-hero">

      {/* Header */}
      <div className="welcome-header">
        <div className="logo">
          <i className="fas fa-graduation-cap" style={{fontSize: '1.5rem'}}></i>
          Quiz Pro
        </div>
      </div>

      {/* Main Content */}
      <div className="welcome-content">
        <div className="welcome-container">
          <div className="welcome-text">
            <h1>Welcome to Quiz Pro</h1>
            <p>Your platform for testing and learning</p>
            
            <div className="welcome-buttons">
              <button className="btn-modern btn-primary" onClick={() => navigate('/login')}>
                <i className="fas fa-sign-in-alt"></i> Login
              </button>
              <button className="btn-modern btn-secondary" onClick={() => navigate('/register')}>
                <i className="fas fa-user-plus"></i> Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Welcome;
