import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [subscribing, setSubscribing] = useState(false);

  const handleSubscribe = () => {
    // Email validation
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      alert('Please enter a valid email address');
      return;
    }

    // Simulate API call
    setSubscribing(true);
    
    // Fake delay to simulate server request
    setTimeout(() => {
      setSubscribing(false);
      setSubscribed(true);
      setEmail('');
      
      // Reset the success message after 5 seconds
      setTimeout(() => {
        setSubscribed(false);
      }, 5000);
    }, 1500);
  };

  return (
    <footer className="footer bg-dark text-white py-4 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-3 mb-md-0">
            <h5>The Incredible Bharat</h5>
            <p className="text-muted">Your one-stop solution for exploring the wonders of India.</p>
          </div>
          <div className="col-md-2 mb-3 mb-md-0">
            <h5>Links</h5>
            <ul className="list-unstyled">
              <li><Link to="/" className="text-white">Home</Link></li>
              <li><Link to="/flights" className="text-white">Domestic Flights</Link></li>
              <li><Link to="/hotels" className="text-white">Indian Hotels</Link></li>
              <li><Link to="/ai-advisor" className="text-white">India Travel Guide</Link></li>
            </ul>
          </div>
          <div className="col-md-2 mb-3 mb-md-0">
            <h5>Company</h5>
            <ul className="list-unstyled">
              <li><Link to="/about" className="text-white">About Us</Link></li>
              <li><Link to="/contact" className="text-white">Contact</Link></li>
            </ul>
          </div>
          <div className="col-md-4">
            <h5>Subscribe to our newsletter</h5>
            {subscribed ? (
              <div className="alert alert-success py-2">
                <i className="bi bi-check-circle-fill me-2"></i>
                Thank you for subscribing!
              </div>
            ) : (
              <div className="input-group mb-3">
                <input 
                  type="email" 
                  className="form-control" 
                  placeholder="Email" 
                  aria-label="Email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={subscribing}
                />
                <button 
                  className="btn btn-primary" 
                  type="button" 
                  onClick={handleSubscribe}
                  disabled={subscribing}
                >
                  {subscribing ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Sending...
                    </>
                  ) : 'Subscribe'}
                </button>
              </div>
            )}
          </div>
        </div>
        <hr className="my-3 bg-secondary" />
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start">
            <p className="mb-0">© {new Date().getFullYear()} The Incredible Bharat. All rights reserved.</p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <div className="social-links">
              <a href="#" className="text-white me-3"><i className="bi bi-facebook"></i></a>
              <a href="#" className="text-white me-3"><i className="bi bi-twitter"></i></a>
              <a href="#" className="text-white me-3"><i className="bi bi-instagram"></i></a>
              <a href="#" className="text-white"><i className="bi bi-linkedin"></i></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;