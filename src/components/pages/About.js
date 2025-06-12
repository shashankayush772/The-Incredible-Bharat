import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-container">
      <div className="container py-5">
        <div className="row mb-5">
          <div className="col-lg-8 mx-auto text-center">
            <h1 className="display-4 mb-4">About TravelEase</h1>
            <p className="lead">
              We're on a mission to make travel planning simple, affordable, and enjoyable for everyone.
            </p>
          </div>
        </div>
        
        {/* Our Story Section */}
        <div className="row mb-5 align-items-center">
          <div className="col-md-6 mb-4 mb-md-0">
            <img 
              src="https://images.unsplash.com/photo-1522199755839-a2bacb67c546?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60" 
              alt="Our Story" 
              className="img-fluid rounded shadow-lg"
            />
          </div>
          <div className="col-md-6">
            <h2 className="mb-4">Our Story</h2>
            <p>
              TravelEase was founded in 2023 with a simple idea: travel planning shouldn't be complicated. 
              We started as a small team of travel enthusiasts who were frustrated with the complexity of booking flights and hotels.
            </p>
            <p>
              Today, we're proud to offer a streamlined platform that combines flight booking, hotel reservations, 
              and AI-powered travel recommendations in one easy-to-use application.
            </p>
            <p>
              Our mission is to help travelers of all experience levels find the perfect destinations, 
              secure the best deals, and create unforgettable memories.
            </p>
          </div>
        </div>
        
        {/* Our Values Section */}
        <div className="row mb-5">
          <div className="col-12 text-center mb-4">
            <h2>Our Values</h2>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card h-100 value-card">
              <div className="card-body text-center">
                <div className="icon-wrapper mb-3">
                  <i className="bi bi-heart"></i>
                </div>
                <h3>Customer First</h3>
                <p>
                  We prioritize our customers' needs and satisfaction above all else. 
                  Every feature we develop is designed with you in mind.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card h-100 value-card">
              <div className="card-body text-center">
                <div className="icon-wrapper mb-3">
                  <i className="bi bi-shield-check"></i>
                </div>
                <h3>Trust & Transparency</h3>
                <p>
                  We believe in being honest and transparent in all our dealings. 
                  No hidden fees, no misleading information—just straightforward service.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card h-100 value-card">
              <div className="card-body text-center">
                <div className="icon-wrapper mb-3">
                  <i className="bi bi-lightbulb"></i>
                </div>
                <h3>Innovation</h3>
                <p>
                  We continuously strive to improve our platform with cutting-edge technology, 
                  like our AI Travel Advisor, to enhance your travel planning experience.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Team Section */}
        <div className="row mb-5">
          <div className="col-12 text-center mb-4">
            <h2>Meet Our Team</h2>
            <p className="lead">The passionate people behind TravelEase</p>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card team-card">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60" 
                className="card-img-top" 
                alt="Team Member"
              />
              <div className="card-body text-center">
                <h5 className="card-title">John Doe</h5>
                <p className="text-muted">Founder & CEO</p>
                <p className="card-text">Travel enthusiast with over 10 years of experience in the tourism industry.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card team-card">
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60" 
                className="card-img-top" 
                alt="Team Member"
              />
              <div className="card-body text-center">
                <h5 className="card-title">Jane Smith</h5>
                <p className="text-muted">Head of Technology</p>
                <p className="card-text">Tech expert passionate about creating intuitive user experiences.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card team-card">
              <img 
                src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60" 
                className="card-img-top" 
                alt="Team Member"
              />
              <div className="card-body text-center">
                <h5 className="card-title">Michael Johnson</h5>
                <p className="text-muted">Customer Relations</p>
                <p className="card-text">Dedicated to ensuring every customer has an amazing experience.</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Call to Action */}
        <div className="row">
          <div className="col-lg-8 mx-auto text-center">
            <h2 className="mb-4">Ready to Start Your Journey?</h2>
            <p className="lead mb-4">
              Join thousands of satisfied travelers who have discovered their perfect destinations with TravelEase.
            </p>
            <button className="btn btn-primary btn-lg">Sign Up Now</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;