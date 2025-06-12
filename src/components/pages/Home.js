import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  // Featured destinations in India
  const featuredDestinations = [
    {
      id: 1,
      name: 'Jaipur',
      description: 'The Pink City with magnificent palaces, vibrant bazaars, and rich Rajasthani culture.',
      image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      price: 'From ₹4,999',
      rating: 4.8,
      tag: 'Popular'
    },
    {
      id: 2,
      name: 'Goa',
      description: 'Beautiful beaches, vibrant nightlife, and Portuguese-influenced architecture in India\'s favorite coastal paradise.',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      price: 'From ₹5,499',
      rating: 4.9,
      tag: 'Trending'
    },
    {
      id: 3,
      name: 'Varanasi',
      description: 'One of the world\'s oldest living cities with sacred ghats along the holy Ganges River.',
      image: 'https://images.unsplash.com/photo-1561361058-c24cecae35ca?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      price: 'From ₹3,999',
      rating: 4.7,
      tag: 'Spiritual'
    },
    {
      id: 4,
      name: 'Kerala',
      description: 'God\'s Own Country with serene backwaters, lush greenery, and Ayurvedic traditions.',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      price: 'From ₹6,999',
      rating: 4.9,
      tag: 'Nature'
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
              <h1 className="display-3 fw-bold mb-4">Discover The Incredible Bharat</h1>
              <p className="lead fs-4 mb-4">Your journey through India begins here. Explore ancient temples, majestic palaces, serene beaches, and vibrant cultures.</p>
              <div className="mt-4 d-flex gap-3">
                <Link to="/flights" className="btn btn-primary btn-lg">
                  <i className="bi bi-airplane me-2"></i>Book Domestic Flights
                </Link>
                <Link to="/hotels" className="btn btn-outline-light btn-lg">
                  <i className="bi bi-building me-2"></i>Find Indian Hotels
                </Link>
              </div>
              <div className="mt-4 d-flex align-items-center">
                <span className="badge bg-light text-dark p-2 me-2">
                  <i className="bi bi-shield-check text-success"></i>
                </span>
                <span className="text-light">Trusted by over 50,000 Indian travelers</span>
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
            <h2 className="display-5 fw-bold mb-3">Experience India with Ease</h2>
            <p className="lead text-muted mx-auto" style={{ maxWidth: '700px' }}>
              We provide comprehensive travel solutions to make your journey through India seamless from start to finish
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
                  <h3 className="card-title mb-3">Domestic Flights</h3>
                  <p className="card-text text-muted mb-4">Find and book the best flights to destinations across India at competitive prices with no hidden fees.</p>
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
                  <h3 className="card-title mb-3">Indian Hotels</h3>
                  <p className="card-text text-muted mb-4">Discover comfortable accommodations from luxury palaces to boutique homestays across India.</p>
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
                  <h3 className="card-title mb-3">India Travel Guide</h3>
                  <p className="card-text text-muted mb-4">Get personalized recommendations for exploring India's diverse regions from our AI-powered assistant.</p>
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
            <h2 className="display-5 fw-bold mb-3">Featured Indian Destinations</h2>
            <p className="lead text-muted">Discover our handpicked selection of India's most amazing places</p>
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
              <h2 className="display-4 fw-bold mb-4">Ready to Explore India?</h2>
              <p className="lead mb-4">Join thousands of happy travelers. Sign up today and receive:</p>
              <div className="cta-features d-flex justify-content-center flex-wrap mb-4">
                <div className="cta-feature-item mx-3 mb-3">
                  <i className="bi bi-gift text-primary me-2"></i>
                  <span>₹500 travel credit</span>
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