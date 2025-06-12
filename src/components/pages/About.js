import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  // Company milestones
  const milestones = [
    {
      year: 2020,
      title: 'The Beginning',
      description: 'TravelEase was founded with a vision to simplify travel planning for everyone.'
    },
    {
      year: 2021,
      title: 'First 10,000 Users',
      description: 'We reached our first major milestone of 10,000 active users on the platform.'
    },
    {
      year: 2022,
      title: 'AI Advisor Launch',
      description: 'Introduced our revolutionary AI Travel Advisor to provide personalized recommendations.'
    },
    {
      year: 2023,
      title: 'Global Expansion',
      description: 'Expanded our services to over 100 countries worldwide with local support teams.'
    }
  ];

  // Company stats
  const stats = [
    { number: '500K+', label: 'Happy Travelers' },
    { number: '100+', label: 'Countries Covered' },
    { number: '24/7', label: 'Customer Support' },
    { number: '4.8/5', label: 'Average Rating' }
  ];

  return (
    <div className="about-container">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 about-hero-content">
              <h1 className="display-3 fw-bold mb-4">Our Story</h1>
              <p className="lead fs-4 mb-4">
                We're on a mission to make travel planning simple, affordable, and enjoyable for everyone around the world.
              </p>
              <Link to="/contact" className="btn btn-light btn-lg px-4">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Our Story Section */}
      <section className="story-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-5 mb-lg-0">
              <div className="story-image">
                <img 
                  src="https://images.unsplash.com/photo-1522199755839-a2bacb67c546?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                  alt="Our Story" 
                  className="img-fluid rounded"
                />
              </div>
            </div>
            <div className="col-lg-6 ps-lg-5">
              <div className="mb-4">
                <span className="badge bg-primary px-3 py-2 mb-2">Our Journey</span>
                <h2 className="display-5 fw-bold mb-4">Transforming Travel Planning</h2>
              </div>
              <p className="lead mb-4">
                TravelEase was founded in 2020 with a simple idea: travel planning shouldn't be complicated. 
                We started as a small team of travel enthusiasts who were frustrated with the complexity of booking flights and hotels.
              </p>
              <p className="mb-4">
                Today, we're proud to offer a streamlined platform that combines flight booking, hotel reservations, 
                and AI-powered travel recommendations in one easy-to-use application. Our innovative approach has helped
                over 500,000 travelers find their perfect destinations.
              </p>
              <p className="mb-4">
                Our mission is to help travelers of all experience levels find the perfect destinations, 
                secure the best deals, and create unforgettable memories without the stress and complexity
                that often comes with travel planning.
              </p>
              <div className="d-flex align-items-center">
                <img 
                  src="https://randomuser.me/api/portraits/men/32.jpg" 
                  alt="CEO" 
                  className="rounded-circle me-3"
                  width="60"
                  height="60"
                />
                <div>
                  <p className="mb-0 fw-bold">John Doe</p>
                  <p className="text-muted mb-0">Founder & CEO</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones Section */}
      <section className="py-5 bg-light">
        <div className="container py-4">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold mb-3">Our Journey</h2>
            <p className="lead text-muted">Key milestones that shaped our company</p>
          </div>
          
          <div className="timeline">
            {milestones.map((milestone, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-badge">
                  <i className="bi bi-calendar"></i>
                </div>
                <div className="timeline-panel">
                  <div className="timeline-heading">
                    <h4 className="timeline-title fw-bold">{milestone.title}</h4>
                    <p className="text-muted mb-2">
                      <i className="bi bi-clock me-1"></i> {milestone.year}
                    </p>
                  </div>
                  <div className="timeline-body">
                    <p>{milestone.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="row g-4">
            {stats.map((stat, index) => (
              <div key={index} className="col-6 col-md-3">
                <div className="stat-item">
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Our Values Section */}
      <section className="values-section">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold mb-3">Our Core Values</h2>
            <p className="lead text-muted">The principles that guide everything we do</p>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="value-card">
                <div className="icon-wrapper">
                  <i className="bi bi-heart"></i>
                </div>
                <h3 className="text-center mb-3">Customer First</h3>
                <p className="text-muted">
                  We prioritize our customers' needs and satisfaction above all else. 
                  Every feature we develop is designed with you in mind, ensuring that your travel experience is seamless from start to finish.
                </p>
                <div className="text-center mt-4">
                  <span className="badge bg-light text-primary px-3 py-2">
                    <i className="bi bi-star-fill me-1"></i> 98% Customer Satisfaction
                  </span>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="value-card">
                <div className="icon-wrapper">
                  <i className="bi bi-shield-check"></i>
                </div>
                <h3 className="text-center mb-3">Trust & Transparency</h3>
                <p className="text-muted">
                  We believe in being honest and transparent in all our dealings. 
                  No hidden fees, no misleading information—just straightforward service that you can rely on every time.
                </p>
                <div className="text-center mt-4">
                  <span className="badge bg-light text-primary px-3 py-2">
                    <i className="bi bi-lock-fill me-1"></i> Secure & Transparent
                  </span>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="value-card">
                <div className="icon-wrapper">
                  <i className="bi bi-lightbulb"></i>
                </div>
                <h3 className="text-center mb-3">Innovation</h3>
                <p className="text-muted">
                  We continuously strive to improve our platform with cutting-edge technology, 
                  like our AI Travel Advisor, to enhance your travel planning experience and stay ahead of industry trends.
                </p>
                <div className="text-center mt-4">
                  <span className="badge bg-light text-primary px-3 py-2">
                    <i className="bi bi-graph-up me-1"></i> Always Improving
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold mb-3">Meet Our Leadership Team</h2>
            <p className="lead text-muted">The passionate people behind TravelEase</p>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="team-card">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                  className="card-img-top" 
                  alt="Team Member"
                />
                <div className="card-body text-center p-4">
                  <h4 className="card-title mb-1">John Doe</h4>
                  <p className="text-primary mb-3">Founder & CEO</p>
                  <p className="card-text text-muted">Travel enthusiast with over 15 years of experience in the tourism industry and a passion for simplifying travel planning.</p>
                  <div className="team-social">
                    <a href="#"><i className="bi bi-linkedin"></i></a>
                    <a href="#"><i className="bi bi-twitter"></i></a>
                    <a href="#"><i className="bi bi-envelope"></i></a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="team-card">
                <img 
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                  className="card-img-top" 
                  alt="Team Member"
                />
                <div className="card-body text-center p-4">
                  <h4 className="card-title mb-1">Jane Smith</h4>
                  <p className="text-primary mb-3">Chief Technology Officer</p>
                  <p className="card-text text-muted">Tech expert with a background in AI and machine learning, passionate about creating intuitive user experiences.</p>
                  <div className="team-social">
                    <a href="#"><i className="bi bi-linkedin"></i></a>
                    <a href="#"><i className="bi bi-twitter"></i></a>
                    <a href="#"><i className="bi bi-envelope"></i></a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="team-card">
                <img 
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                  className="card-img-top" 
                  alt="Team Member"
                />
                <div className="card-body text-center p-4">
                  <h4 className="card-title mb-1">Michael Johnson</h4>
                  <p className="text-primary mb-3">Head of Customer Experience</p>
                  <p className="card-text text-muted">Dedicated to ensuring every customer has an amazing experience with a background in hospitality management.</p>
                  <div className="team-social">
                    <a href="#"><i className="bi bi-linkedin"></i></a>
                    <a href="#"><i className="bi bi-twitter"></i></a>
                    <a href="#"><i className="bi bi-envelope"></i></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Call to Action */}
      <section className="cta-section">
        <div className="container position-relative">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <h2 className="display-4 fw-bold mb-4">Join Our Journey</h2>
              <p className="lead mb-4">
                Become part of our growing community of travelers who have discovered the ease of planning trips with TravelEase.
              </p>
              <div className="d-flex justify-content-center gap-3">
                <Link to="/register" className="btn btn-primary btn-lg px-4 py-3">
                  Sign Up Now
                </Link>
                <Link to="/contact" className="btn btn-outline-primary btn-lg px-4 py-3">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;