import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './style/auth.css';

export default function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Login data:', formData);
      setIsLoading(false);
      // Navigate to dashboard after successful login
      navigate('/dashboard');
    }, 1500);
  };

  const handleGoogleLogin = () => {
    console.log('Google login clicked');
    // Implement Google OAuth here
  };

  const handleForgotPassword = () => {
    navigate('/forgot-password');
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        {/* Left Section - Illustration */}
        <div className="auth-left">
          <div className="auth-illustration">
            <div className="library-icon">📚</div>
            <h2 className="auth-welcome">Welcome Back!</h2>
            <p className="auth-subtitle">
              Sign in to continue exploring our vast collection of books and resources
            </p>
            <div className="auth-features">
              <div className="feature-item">
                <span className="feature-icon">✓</span>
                <span>Access 50,000+ books</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">✓</span>
                <span>Track borrowed items</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">✓</span>
                <span>Join library events</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Login Form */}
        <div className="auth-right">
          <div className="auth-header">
            <Link to="/" className="back-home">
              ← Back to Home
            </Link>
            <h1 className="auth-title">Sign In</h1>
            <p className="auth-description">
              Don't have an account? <Link to="/register" className="auth-link">Create one</Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email Address
              </label>
              <div className="input-group">
                <span className="input-icon">✉️</span>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  placeholder="Enter your email"
                />
              </div>
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <div className="password-header">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="forgot-password"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="input-group">
                <span className="input-icon">🔒</span>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`form-input ${errors.password ? 'error' : ''}`}
                  placeholder="Enter your password"
                />
                <button type="button" className="toggle-password" onClick={() => {}}>
                  👁️
                </button>
              </div>
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            <div className="form-options">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="checkbox-input"
                />
                <span className="checkbox-custom"></span>
                <span className="checkbox-text">Remember me</span>
              </label>
            </div>

            <button type="submit" className="auth-button primary" disabled={isLoading}>
              {isLoading ? (
                <>
                  <span className="spinner"></span>
                  Signing In...
                </>
              ) : (
                'Sign In'
              )}
            </button>

            <div className="divider">
              <span>Or continue with</span>
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              className="auth-button google"
            >
              <span className="google-icon">G</span>
              Sign in with Google
            </button>
          </form>

          <div className="auth-footer">
            <p className="terms">
              By signing in, you agree to our{' '}
              <Link to="/terms" className="auth-link">Terms of Service</Link> and{' '}
              <Link to="/privacy" className="auth-link">Privacy Policy</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}