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
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      price: 'From $599',
      rating: 4.8,
      tag: 'Popular'
    },
    {
      id: 2,
      name: 'Santorini',
      description: 'Experience the breathtaking views of white buildings and blue domes overlooking the Aegean Sea.',
      image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      price: 'From $749',
      rating: 4.9,
      tag: 'Trending'
    },
    {
      id: 3,
      name: 'New York',
      description: 'The city that never sleeps offers endless entertainment and iconic sights.',
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      price: 'From $499',
      rating: 4.7,
      tag: 'Best Deal'
    },
    {
      id: 4,
      name: 'Kyoto',
      description: 'Immerse yourself in Japanese culture with ancient temples, traditional gardens and geisha districts.',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      price: 'From $899',
      rating: 4.9,
      tag: 'Cultural'
    }
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="overlay"></div>
        <div className="container h-100">
          <div className="row h-100 align-items-center">
            <div className="col-md-8 text-white hero-content">
              <h1 className="display-3 fw-bold mb-4">Explore the World with Ease</h1>
              <p className="lead fs-4 mb-4">Your journey begins here. Discover new destinations, create unforgettable memories, and travel with confidence.</p>
              <div className="mt-4 d-flex gap-3">
                <Link to="/flights" className="btn btn-primary btn-lg">
                  <i className="bi bi-airplane me-2"></i>Book Flights
                </Link>
                <Link to="/hotels" className="btn btn-outline-light btn-lg">
                  <i className="bi bi-building me-2"></i>Find Hotels
                </Link>
              </div>
              <div className="mt-4 d-flex align-items-center">
                <span className="badge bg-light text-dark p-2 me-2">
                  <i className="bi bi-shield-check text-success"></i>
                </span>
                <span className="text-light">Trusted by over 10,000 travelers worldwide</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section py-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-primary px-3 py-2 mb-2">Our Services</span>
            <h2 className="display-5 fw-bold mb-3">How We Make Travel Simple</h2>
            <p className="lead text-muted mx-auto" style={{ maxWidth: '700px' }}>
              We provide comprehensive travel solutions to make your journey seamless from start to finish
            </p>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 service-card">
                <div className="card-body text-center p-4">
                  <div className="icon-wrapper mb-4">
                    <div className="icon-circle">
                      <i className="bi bi-airplane"></i>
                    </div>
                  </div>
                  <h3 className="card-title mb-3">Flight Booking</h3>
                  <p className="card-text text-muted mb-4">Find and book the best flights to your dream destinations at competitive prices with no hidden fees.</p>
                  <div className="features mb-4">
                    <div className="feature-item">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <span>Price match guarantee</span>
                    </div>
                    <div className="feature-item">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <span>Free cancellation options</span>
                    </div>
                    <div className="feature-item">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <span>24/7 customer support</span>
                    </div>
                  </div>
                  <Link to="/flights" className="btn btn-primary w-100">Book Now</Link>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 service-card">
                <div className="card-body text-center p-4">
                  <div className="icon-wrapper mb-4">
                    <div className="icon-circle">
                      <i className="bi bi-building"></i>
                    </div>
                  </div>
                  <h3 className="card-title mb-3">Hotel Booking</h3>
                  <p className="card-text text-muted mb-4">Discover comfortable accommodations that fit your budget and preferences in any destination.</p>
                  <div className="features mb-4">
                    <div className="feature-item">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <span>Best rate guarantee</span>
                    </div>
                    <div className="feature-item">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <span>Verified guest reviews</span>
                    </div>
                    <div className="feature-item">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <span>Secure payment options</span>
                    </div>
                  </div>
                  <Link to="/hotels" className="btn btn-primary w-100">Find Hotels</Link>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 service-card">
                <div className="card-body text-center p-4">
                  <div className="icon-wrapper mb-4">
                    <div className="icon-circle">
                      <i className="bi bi-robot"></i>
                    </div>
                  </div>
                  <h3 className="card-title mb-3">AI Travel Advisor</h3>
                  <p className="card-text text-muted mb-4">Get personalized travel recommendations from our AI-powered assistant based on your preferences.</p>
                  <div className="features mb-4">
                    <div className="feature-item">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <span>Personalized itineraries</span>
                    </div>
                    <div className="feature-item">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <span>Budget optimization</span>
                    </div>
                    <div className="feature-item">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <span>Local insights & tips</span>
                    </div>
                  </div>
                  <Link to="/ai-advisor" className="btn btn-primary w-100">Get Advice</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="destinations-section py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold mb-3">Featured Destinations</h2>
            <p className="lead text-muted">Discover our handpicked selection of the world's most amazing places</p>
          </div>
          <div className="row g-4">
            {featuredDestinations.map(destination => (
              <div key={destination.id} className="col-md-6 col-lg-3">
                <div className="card h-100 destination-card">
                  <div className="position-relative">
                    <img src={destination.image} className="card-img-top" alt={destination.name} />
                    <span className="position-absolute top-0 end-0 badge bg-primary m-3">{destination.tag}</span>
                  </div>
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <h5 className="card-title mb-0">{destination.name}</h5>
                      <span className="text-warning">
                        <i className="bi bi-star-fill"></i> {destination.rating}
                      </span>
                    </div>
                    <p className="card-text text-muted">{destination.description}</p>
                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <span className="fw-bold text-primary">{destination.price}</span>
                      <Link to="/flights" className="btn btn-sm btn-outline-primary rounded-pill px-3">
                        <i className="bi bi-airplane me-1"></i> Explore
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <Link to="/flights" className="btn btn-outline-primary btn-lg">View All Destinations</Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section py-5">
        <div className="container position-relative">
          <div className="row justify-content-center">
            <div className="col-md-10 col-lg-8 text-center">
              <h2 className="display-4 fw-bold mb-4">Ready for Your Next Adventure?</h2>
              <p className="lead mb-4">Join thousands of happy travelers. Sign up today and receive:</p>
              <div className="cta-features d-flex justify-content-center flex-wrap mb-4">
                <div className="cta-feature-item mx-3 mb-3">
                  <i className="bi bi-gift text-primary me-2"></i>
                  <span>$50 travel credit</span>
                </div>
                <div className="cta-feature-item mx-3 mb-3">
                  <i className="bi bi-percent text-primary me-2"></i>
                  <span>Exclusive member discounts</span>
                </div>
                <div className="cta-feature-item mx-3 mb-3">
                  <i className="bi bi-bell text-primary me-2"></i>
                  <span>Price drop alerts</span>
                </div>
              </div>
              <Link to="/register" className="btn btn-primary btn-lg px-5 py-3">
                <i className="bi bi-person-plus me-2"></i>Sign Up Now
              </Link>
              <p className="mt-3 text-muted small">Already have an account? <Link to="/login" className="text-primary">Log in</Link></p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;