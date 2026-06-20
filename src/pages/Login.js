import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './pages.css';

function Login({ onLogin }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Initialize test data on first load
  useEffect(() => {
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    if (registeredUsers.length === 0) {
      const testUsers = [
        { 
          id: 1, 
          name: 'Rahul Singh', 
          email: 'rahul@example.com', 
          password: 'password123', 
          role: 'student'
        },
        { 
          id: 2, 
          name: 'Priya Sharma', 
          email: 'priya@example.com', 
          password: 'password123', 
          role: 'student'
        },
        {
          id: 3,
          name: 'Admin User',
          email: 'admin@example.com',
          password: 'admin123',
          role: 'admin'
        }
      ];
      localStorage.setItem('registeredUsers', JSON.stringify(testUsers));
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    // Trim inputs
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPassword = password.trim();
    
    // Validate input
    if (!trimmedEmail || !trimmedPassword) {
      setError('Please enter both email and password');
      setLoading(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address');
      setLoading(false);
      return;
    }
    
    // Find user
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const user = registeredUsers.find(u => 
      u.email.toLowerCase() === trimmedEmail && 
      u.password === trimmedPassword && 
      u.role === role
    );
    
    if (!user) {
      setError('Invalid email, password, or role');
      setLoading(false);
      return;
    }

    // Login successful
    localStorage.setItem('currentUser', JSON.stringify(user));
    localStorage.setItem('authToken', 'token_' + user.id + '_' + Date.now());
    
    setTimeout(() => {
      onLogin && onLogin(user);
      navigate(user.role === 'admin' ? '/admin-dashboard' : '/student-dashboard');
    }, 500);
    
    setLoading(false);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <i className="fas fa-graduation-cap"></i>
          <h2>Quiz Portal</h2>
        </div>

        <div className="login-body">
          {error && (
            <div className="alert alert-error">
              <i className="fas fa-exclamation-circle"></i>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Login as</label>
              <select 
                className="form-control"
                value={role} 
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="student">Student</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div className="form-group">
              <label>Email</label>
              <input 
                type="email"
                className="form-control"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input 
                type="password"
                className="form-control"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button 
              type="submit"
              className="btn-login"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="login-footer">
            <p>Test Credentials:</p>
            <small>Email: rahul@example.com | Password: password123</small><br/>
            <small>Email: admin@example.com | Password: admin123</small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;