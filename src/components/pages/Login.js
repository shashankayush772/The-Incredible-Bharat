import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { loginUser } from '../../services/api';
import './Auth.css';

const Login = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      // For demo purposes, simulate successful login without actual API call
      // In a real app, we would use: const response = await loginUser(formData);
      
      // Demo login validation - accept any username with password length >= 6
      if (formData.password.length < 6) {
        throw new Error('Password must be at least 6 characters');
      }
      
      // Create mock response
      const mockResponse = {
        id: '12345',
        username: formData.username
      };
      
      // Add a slight delay to simulate network request
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Store user data in localStorage
      localStorage.setItem('user', JSON.stringify({
        id: mockResponse.id,
        username: mockResponse.username
      }));
      
      // Dispatch custom event to notify Navbar
      window.dispatchEvent(new Event('loginStatusChanged'));
      
      // Show success message
      const successMessage = document.createElement('div');
      successMessage.className = 'alert alert-success';
      successMessage.textContent = 'Login successful! Redirecting...';
      
      // Find the error div and replace it or insert before the form
      const errorDiv = document.querySelector('.alert-danger');
      if (errorDiv) {
        errorDiv.parentNode.replaceChild(successMessage, errorDiv);
      } else {
        const form = document.querySelector('form');
        form.parentNode.insertBefore(successMessage, form);
      }
      
      // Redirect to the page the user was trying to access, or home after a short delay
      setTimeout(() => {
        navigate(from);
      }, 1500);
      
      /* In a real app with working backend:
      const response = await loginUser(formData);
      
      // Store user data in localStorage
      localStorage.setItem('user', JSON.stringify({
        id: response.id,
        username: response.username
      }));
      
      // Redirect to the page the user was trying to access, or home
      navigate(from);
      */
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card shadow-lg">
              <div className="card-body p-5">
                <h2 className="text-center mb-4">Login</h2>
                
                {error && (
                  <div className="alert alert-danger" role="alert">
                    {error}
                  </div>
                )}
                
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="username" className="form-label">Username</label>
                    <input
                      type="text"
                      className="form-control"
                      id="username"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  
                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input
                      type="password"
                      className="form-control"
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  
                  <div className="d-grid mb-4">
                    <button 
                      type="submit" 
                      className="btn btn-primary btn-lg"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Logging in...
                        </>
                      ) : 'Login'}
                    </button>
                  </div>
                  
                  <div className="text-center">
                    <p>
                      Don't have an account? <Link to="/register">Register</Link>
                    </p>
                  </div>
                </form>
              </div>
            </div>
            
            <div className="card mt-4">
              <div className="card-body">
                <h5 className="card-title">Demo Credentials</h5>
                <p className="card-text">For testing purposes, you can use:</p>
                <ul className="mb-0">
                  <li><strong>Username:</strong> demo</li>
                  <li><strong>Password:</strong> password</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;