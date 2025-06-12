import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer bg-dark text-white py-4 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-3 mb-md-0">
            <h5>TravelEase</h5>
            <p className="text-muted">Your one-stop solution for all travel needs.</p>
          </div>
          <div className="col-md-2 mb-3 mb-md-0">
            <h5>Links</h5>
            <ul className="list-unstyled">
              <li><Link to="/" className="text-white">Home</Link></li>
              <li><Link to="/flights" className="text-white">Flights</Link></li>
              <li><Link to="/hotels" className="text-white">Hotels</Link></li>
              <li><Link to="/ai-advisor" className="text-white">AI Advisor</Link></li>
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
            <div className="input-group mb-3">
              <input type="email" className="form-control" placeholder="Email" aria-label="Email" />
              <button className="btn btn-primary" type="button">Subscribe</button>
            </div>
          </div>
        </div>
        <hr className="my-3 bg-secondary" />
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start">
            <p className="mb-0">© {new Date().getFullYear()} TravelEase. All rights reserved.</p>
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