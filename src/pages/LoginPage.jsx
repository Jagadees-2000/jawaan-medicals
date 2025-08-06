import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useLocalStorage from '../hooks/useLocalStorage';
import './LoginPage.css';

const LoginPage = () => {
  const navigate = useNavigate();
  const [, setUser] = useLocalStorage('user', null);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: null
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitting(true);
      
      // Simulate API call
      setTimeout(() => {
        // In a real app, you would verify credentials with an API
        // For demo purposes, we'll create a user object
        const user = {
          id: Date.now(),
          name: 'Demo User',
          email: formData.email,
          joinDate: new Date().toISOString()
        };
        
        setUser(user);
        setIsSubmitting(false);
        navigate('/');
      }, 1500);
    }
  };

  return (
    <div className="login-page">
      <div className="container">
        <div className="login-container">
          <div className="login-form">
            <h1>Welcome Back</h1>
            <p>Sign in to your Jawaan account</p>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? 'error' : ''}
                  placeholder="Enter your email address"
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={errors.password ? 'error' : ''}
                  placeholder="Enter your password"
                />
                {errors.password && <span className="error-message">{errors.password}</span>}
              </div>
              
              <div className="form-options">
                <div className="remember-me">
                  <input type="checkbox" id="remember" />
                  <label htmlFor="remember">Remember me</label>
                </div>
                <a href="/forgot-password" className="forgot-password">Forgot password?</a>
              </div>
              
              <button 
                type="submit" 
                className="btn login-btn" 
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span><i className="fas fa-spinner fa-spin"></i> Signing In...</span>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>
            
            <div className="register-link">
              Don't have an account? <a href="/register">Create Account</a>
            </div>
          </div>
          
          <div className="login-info">
            <div className="info-card">
              <div className="info-icon">
                <i className="fas fa-user-md"></i>
              </div>
              <h3>Quality Medical Equipment</h3>
              <p>Access a wide range of high-quality medical equipment and healthcare products.</p>
            </div>
            
            <div className="info-card">
              <div className="info-icon">
                <i className="fas fa-home"></i>
              </div>
              <h3>Healthcare Services</h3>
              <p>Book healthcare services and get professional medical assistance at your doorstep.</p>
            </div>
            
            <div className="info-card">
              <div className="info-icon">
                <i className="fas fa-heartbeat"></i>
              </div>
              <h3>Health & Wellness</h3>
              <p>Take control of your health with our comprehensive healthcare solutions.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;