import React, { useState } from 'react';
import { submitContactForm } from '../../services/api';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [formStatus, setFormStatus] = useState({
    submitted: false,
    success: false,
    message: ''
  });
  
  const [loading, setLoading] = useState(false);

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
    
    try {
      await submitContactForm(formData);
      setFormStatus({
        submitted: true,
        success: true,
        message: 'Thank you for your message! We will get back to you soon.'
      });
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        message: ''
      });
    } catch (error) {
      setFormStatus({
        submitted: true,
        success: false,
        message: 'There was an error sending your message. Please try again later.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-container">
      <div className="container py-5">
        <div className="row mb-5">
          <div className="col-lg-8 mx-auto text-center">
            <h1 className="display-4 mb-4">Contact Us</h1>
            <p className="lead">
              Have questions or feedback? We'd love to hear from you!
            </p>
          </div>
        </div>
        
        <div className="row">
          <div className="col-lg-8 mx-auto">
            <div className="card shadow-lg">
              <div className="card-body p-5">
                {formStatus.submitted ? (
                  <div className={`alert ${formStatus.success ? 'alert-success' : 'alert-danger'}`} role="alert">
                    {formStatus.message}
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                      <label htmlFor="name" className="form-label">Your Name</label>
                      <input
                        type="text"
                        className="form-control"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    
                    <div className="mb-4">
                      <label htmlFor="email" className="form-label">Email Address</label>
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    
                    <div className="mb-4">
                      <label htmlFor="message" className="form-label">Message</label>
                      <textarea
                        className="form-control"
                        id="message"
                        name="message"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>
                    
                    <div className="d-grid">
                      <button 
                        type="submit" 
                        className="btn btn-primary btn-lg"
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            Sending...
                          </>
                        ) : 'Send Message'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
        
        <div className="row mt-5">
          <div className="col-md-4 mb-4">
            <div className="card contact-info-card h-100">
              <div className="card-body text-center">
                <div className="icon-wrapper mb-3">
                  <i className="bi bi-geo-alt"></i>
                </div>
                <h3>Our Location</h3>
                <p>42 Tourism Avenue<br />New Delhi, 110001<br />India</p>
              </div>
            </div>
          </div>
          
          <div className="col-md-4 mb-4">
            <div className="card contact-info-card h-100">
              <div className="card-body text-center">
                <div className="icon-wrapper mb-3">
                  <i className="bi bi-envelope"></i>
                </div>
                <h3>Email Us</h3>
                <p>info@incrediblebharat.com<br />support@incrediblebharat.com</p>
              </div>
            </div>
          </div>
          
          <div className="col-md-4 mb-4">
            <div className="card contact-info-card h-100">
              <div className="card-body text-center">
                <div className="icon-wrapper mb-3">
                  <i className="bi bi-telephone"></i>
                </div>
                <h3>Call Us</h3>
                <p>+91 8264341412<br />Mon-Sat, 9am-6pm IST</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="row mt-5">
          <div className="col-12">
            <div className="card">
              <div className="card-body p-0">
                <div className="map-container">
                  {/* India map image */}
                  <img 
                    src="https://images.unsplash.com/photo-1625153979079-659514a98de5?q=80&w=2019&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                    alt="Map of India" 
                    className="img-fluid india-map"
                  />
                  <div className="map-overlay">
                    <div className="map-marker">
                      <i className="bi bi-geo-alt-fill"></i>
                      <span className="marker-pulse"></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;