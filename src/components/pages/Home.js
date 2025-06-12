import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  // Featured destinations
  const featuredDestinations = [
    {
      id: 1,
      name: 'Paris',
      description: 'The City of Light awaits with its iconic landmarks and romantic atmosphere.',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60'
    },
    {
      id: 2,
      name: 'Bali',
      description: 'Experience paradise on earth with stunning beaches and vibrant culture.',
      image: 'https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60'
    },
    {
      id: 3,
      name: 'New York',
      description: 'The city that never sleeps offers endless entertainment and iconic sights.',
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60'
    },
    {
      id: 4,
      name: 'Tokyo',
      description: 'Discover the perfect blend of tradition and innovation in Japan\'s capital.',
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60'
    }
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="overlay"></div>
        <div className="container h-100">
          <div className="row h-100 align-items-center">
            <div className="col-md-8 text-white">
              <h1 className="display-4 fw-bold">Discover Your Perfect Journey</h1>
              <p className="lead">Book flights, hotels, and get personalized travel recommendations with our AI advisor.</p>
              <div className="mt-4">
                <Link to="/flights" className="btn btn-primary btn-lg me-3">Book Flights</Link>
                <Link to="/hotels" className="btn btn-outline-light btn-lg">Find Hotels</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section py-5">
        <div className="container">
          <h2 className="text-center mb-5">Our Services</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 service-card">
                <div className="card-body text-center">
                  <div className="icon-wrapper mb-3">
                    <i className="bi bi-airplane"></i>
                  </div>
                  <h3 className="card-title">Flight Booking</h3>
                  <p className="card-text">Find and book the best flights to your dream destinations at competitive prices.</p>
                  <Link to="/flights" className="btn btn-outline-primary">Book Now</Link>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 service-card">
                <div className="card-body text-center">
                  <div className="icon-wrapper mb-3">
                    <i className="bi bi-building"></i>
                  </div>
                  <h3 className="card-title">Hotel Booking</h3>
                  <p className="card-text">Discover comfortable accommodations that fit your budget and preferences.</p>
                  <Link to="/hotels" className="btn btn-outline-primary">Find Hotels</Link>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 service-card">
                <div className="card-body text-center">
                  <div className="icon-wrapper mb-3">
                    <i className="bi bi-robot"></i>
                  </div>
                  <h3 className="card-title">AI Travel Advisor</h3>
                  <p className="card-text">Get personalized travel recommendations from our AI-powered assistant.</p>
                  <Link to="/ai-advisor" className="btn btn-outline-primary">Get Advice</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="destinations-section py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5">Featured Destinations</h2>
          <div className="row g-4">
            {featuredDestinations.map(destination => (
              <div key={destination.id} className="col-md-6 col-lg-3">
                <div className="card h-100 destination-card">
                  <img src={destination.image} className="card-img-top" alt={destination.name} />
                  <div className="card-body">
                    <h5 className="card-title">{destination.name}</h5>
                    <p className="card-text">{destination.description}</p>
                    <Link to="/flights" className="btn btn-sm btn-primary">Explore</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-10 col-lg-8 text-center">
              <h2 className="mb-4">Ready to start your adventure?</h2>
              <p className="lead mb-4">Sign up today and get exclusive deals on flights and hotels!</p>
              <Link to="/register" className="btn btn-primary btn-lg">Sign Up Now</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;