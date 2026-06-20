import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './pages.css';

function Register({ onRegister }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student'
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    // Check if email already exists (case-insensitive)
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const trimmedEmail = formData.email.trim().toLowerCase();
    
    if (registeredUsers.some(u => u.email.toLowerCase() === trimmedEmail)) {
      setErrors({ email: 'Email already registered' });
      setLoading(false);
      return;
    }

    // Save new user
    const newUser = {
      id: Date.now(),
      name: formData.name.trim(),
      email: trimmedEmail,
      password: formData.password.trim(),
      role: formData.role,
      createdAt: new Date().toISOString()
    };

    registeredUsers.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
    console.log('User registered successfully:', newUser);
    console.log('All registered users:', registeredUsers);

    // Auto-login
    setTimeout(() => {
      const userToStore = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        password: newUser.password,
        role: newUser.role
      };
      console.log('Auto-login user:', userToStore);
      localStorage.setItem('currentUser', JSON.stringify(userToStore));
      onRegister && onRegister(userToStore);
      navigate(newUser.role === 'admin' ? '/admin-dashboard' : '/student-dashboard');
    }, 500);
  };

  return (
    <div className="auth-container">

      <div className="auth-card">
        <div className="auth-header">
          <h2 className="auth-title">Create Account</h2>
          <p className="auth-subtitle">Join our learning community</p>
        </div>

        <div className="auth-body">
          <form onSubmit={handleSubmit}>
            {/* Full Name */}
            <div className="form-group">
              <label className="form-label"><i className="fas fa-user" style={{marginRight: '0.375rem'}}></i>Full Name</label>
              <input 
                type="text" 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                placeholder="John Doe"
                className="form-control"
              />
              {errors.name && <div className="form-error"><i className="fas fa-exclamation-circle" style={{marginRight: '0.25rem'}}></i>{errors.name}</div>}
            </div>

            {/* Email */}
            <div className="form-group">
              <label className="form-label"><i className="fas fa-envelope" style={{marginRight: '0.375rem'}}></i>Email Address</label>
              <input 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange} 
                placeholder="you@example.com"
                className="form-control"
              />
              {errors.email && <div className="form-error"><i className="fas fa-exclamation-circle" style={{marginRight: '0.25rem'}}></i>{errors.email}</div>}
            </div>

            {/* Role Selection */}
            <div className="form-group">
              <label className="form-label"><i className="fas fa-user-check" style={{marginRight: '0.375rem'}}></i>Account Type</label>
              <select 
                name="role" 
                value={formData.role} 
                onChange={handleChange}
                className="form-select"
              >
                <option value="student"><i className="fas fa-book"></i> Student - Take quizzes & view results</option>
                <option value="admin"><i className="fas fa-cog"></i> Admin - Create & manage quizzes</option>
              </select>
            </div>

            {/* Password */}
            <div className="form-group">
              <label className="form-label"><i className="fas fa-lock" style={{marginRight: '0.375rem'}}></i>Password</label>
              <div className="password-toggle">
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  name="password" 
                  value={formData.password} 
                  onChange={handleChange} 
                  placeholder="At least 6 characters"
                  className="form-control"
                />
                <button 
                  type="button" 
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <i className={`fas fa-eye${showPassword ? '' : '-slash'}`}></i>
                </button>
              </div>
              {errors.password && <div className="form-error"><i className="fas fa-exclamation-circle" style={{marginRight: '0.25rem'}}></i>{errors.password}</div>}
            </div>

            {/* Confirm Password */}
            <div className="form-group">
              <label className="form-label"><i className="fas fa-lock" style={{marginRight: '0.375rem'}}></i>Confirm Password</label>
              <div className="password-toggle">
                <input 
                  type={showConfirm ? 'text' : 'password'} 
                  name="confirmPassword" 
                  value={formData.confirmPassword} 
                  onChange={handleChange} 
                  placeholder="Re-enter your password"
                  className="form-control"
                />
                <button 
                  type="button" 
                  className="toggle-password"
                  onClick={() => setShowConfirm(!showConfirm)}
                >
                  <i className={`fas fa-eye${showConfirm ? '' : '-slash'}`}></i>
                </button>
              </div>
              {errors.confirmPassword && <div className="form-error"><i className="fas fa-exclamation-circle" style={{marginRight: '0.25rem'}}></i>{errors.confirmPassword}</div>}
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              className="auth-button"
              disabled={loading}
            >
              <i className={`fas fa-${loading ? 'spinner fa-spin' : 'user-plus'}`} style={{marginRight: '0.375rem'}}></i>
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          {/* Divider */}
          <div className="auth-divider">
            <span>Already have an account?</span>
          </div>

          {/* Sign In Button */}
          <button 
            type="button"
            onClick={() => navigate('/login')}
            className="btn-modern btn-secondary"
            style={{ width: '100%' }}
          >
            <i className="fas fa-sign-in-alt" style={{marginRight: '0.375rem'}}></i>Sign In
          </button>

          {/* Footer */}
          <div className="auth-footer">
            <p><i className="fas fa-shield-alt" style={{marginRight: '0.375rem'}}></i>By creating an account, you agree to our Terms & Conditions</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
