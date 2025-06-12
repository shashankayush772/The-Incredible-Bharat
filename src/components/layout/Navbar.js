import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

// Declare bootstrap as a global variable to avoid ESLint errors
/* global bootstrap */

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  // Check login status when component mounts and when localStorage changes
  useEffect(() => {
    const checkLoginStatus = () => {
      const user = localStorage.getItem('user');
      if (user) {
        const userData = JSON.parse(user);
        setIsLoggedIn(true);
        setUsername(userData.username);
      } else {
        setIsLoggedIn(false);
        setUsername('');
      }
    };

    // Check initial login status
    checkLoginStatus();

    // Listen for storage events (when localStorage changes)
    window.addEventListener('storage', checkLoginStatus);

    // Custom event for login/logout
    window.addEventListener('loginStatusChanged', checkLoginStatus);

    return () => {
      window.removeEventListener('storage', checkLoginStatus);
      window.removeEventListener('loginStatusChanged', checkLoginStatus);
    };
  }, []);

  const handleLogout = () => {
    // Remove user data from localStorage
    localStorage.removeItem('user');
    
    // Update state
    setIsLoggedIn(false);
    setUsername('');
    
    // Show logout message
    const logoutMessage = document.createElement('div');
    logoutMessage.className = 'toast align-items-center text-white bg-success border-0 position-fixed top-0 end-0 m-3';
    logoutMessage.setAttribute('role', 'alert');
    logoutMessage.setAttribute('aria-live', 'assertive');
    logoutMessage.setAttribute('aria-atomic', 'true');
    logoutMessage.innerHTML = `
      <div class="d-flex">
        <div class="toast-body">
          <i class="bi bi-check-circle me-2"></i>
          Logged out successfully!
        </div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
    `;
    
    document.body.appendChild(logoutMessage);
    
    // Initialize and show the toast
    // Check if Bootstrap is available
    if (typeof bootstrap !== 'undefined') {
      const bsToast = new bootstrap.Toast(logoutMessage);
      bsToast.show();
    } else {
      // Fallback if Bootstrap JS is not loaded
      setTimeout(() => {
        if (document.body.contains(logoutMessage)) {
          document.body.removeChild(logoutMessage);
        }
      }, 3000);
    }
    
    // Remove toast after it's hidden
    logoutMessage.addEventListener('hidden.bs.toast', () => {
      document.body.removeChild(logoutMessage);
    });
    
    // Navigate to home page
    navigate('/');
    
    // Dispatch custom event to notify other components
    window.dispatchEvent(new Event('loginStatusChanged'));
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <Link className="navbar-brand" to="/">The Incredible Bharat</Link>
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav" 
          aria-controls="navbarNav" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/flights">Domestic Flights</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/hotels">Indian Hotels</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/ai-advisor">India Travel Guide</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contact</Link>
            </li>
          </ul>
          <div className="d-flex align-items-center">
            {isLoggedIn ? (
              <>
                <div className="text-light me-3">
                  <i className="bi bi-person-circle me-1"></i>
                  <span>Welcome, {username}</span>
                </div>
                <button className="btn btn-outline-light" onClick={handleLogout}>
                  <i className="bi bi-box-arrow-right me-1"></i>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link className="btn btn-outline-light me-2" to="/login">
                  <i className="bi bi-box-arrow-in-right me-1"></i>
                  Login
                </Link>
                <Link className="btn btn-light" to="/register">
                  <i className="bi bi-person-plus me-1"></i>
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;