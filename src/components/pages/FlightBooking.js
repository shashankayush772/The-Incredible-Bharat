import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDestinations, bookFlight } from '../../services/api';
import './FlightBooking.css';

const FlightBooking = () => {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [searchedFlight, setSearchedFlight] = useState(null);
  const [flightDetails, setFlightDetails] = useState(null);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    from_location: '',
    to_location: '',
    departure_date: '',
    return_date: '',
    passengers: 1,
    trip_type: 'round-trip'
  });

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const data = await getDestinations();
        setDestinations(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load destinations. Please try again later.');
        setLoading(false);
      }
    };

    fetchDestinations();
  }, []);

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
    
    // Save the current form data before resetting
    const currentFormData = { ...formData };
    setSearchedFlight(currentFormData);
    
    // Generate flight details
    const fromDestination = destinations.find(d => d.code === currentFormData.from_location);
    const toDestination = destinations.find(d => d.code === currentFormData.to_location);
    
    // Generate random flight numbers
    const outboundFlightNumber = `TL${Math.floor(1000 + Math.random() * 9000)}`;
    const returnFlightNumber = currentFormData.trip_type === 'round-trip' 
      ? `TL${Math.floor(1000 + Math.random() * 9000)}` 
      : null;
    
    // Generate random prices
    const basePrice = Math.floor(300 + Math.random() * 700);
    const taxes = Math.floor(basePrice * 0.2);
    const totalPrice = basePrice + taxes;
    
    // Generate random flight times
    const departureTime = `${Math.floor(6 + Math.random() * 12)}:${Math.floor(Math.random() * 6)}${Math.floor(Math.random() * 10)} ${Math.random() > 0.5 ? 'AM' : 'PM'}`;
    const arrivalTime = `${Math.floor(6 + Math.random() * 12)}:${Math.floor(Math.random() * 6)}${Math.floor(Math.random() * 10)} ${Math.random() > 0.5 ? 'AM' : 'PM'}`;
    const returnDepartureTime = `${Math.floor(6 + Math.random() * 12)}:${Math.floor(Math.random() * 6)}${Math.floor(Math.random() * 10)} ${Math.random() > 0.5 ? 'AM' : 'PM'}`;
    const returnArrivalTime = `${Math.floor(6 + Math.random() * 12)}:${Math.floor(Math.random() * 6)}${Math.floor(Math.random() * 10)} ${Math.random() > 0.5 ? 'AM' : 'PM'}`;
    
    // Generate flight duration
    const flightDuration = `${Math.floor(2 + Math.random() * 10)}h ${Math.floor(Math.random() * 60)}m`;
    const returnFlightDuration = `${Math.floor(2 + Math.random() * 10)}h ${Math.floor(Math.random() * 60)}m`;
    
    // Create flight details object
    const details = {
      outbound: {
        flightNumber: outboundFlightNumber,
        from: fromDestination ? fromDestination.city : currentFormData.from_location,
        to: toDestination ? toDestination.city : currentFormData.to_location,
        date: currentFormData.departure_date,
        departureTime,
        arrivalTime,
        duration: flightDuration,
        aircraft: 'Boeing 737-800',
        class: 'Economy'
      },
      return: currentFormData.trip_type === 'round-trip' ? {
        flightNumber: returnFlightNumber,
        from: toDestination ? toDestination.city : currentFormData.to_location,
        to: fromDestination ? fromDestination.city : currentFormData.from_location,
        date: currentFormData.return_date,
        departureTime: returnDepartureTime,
        arrivalTime: returnArrivalTime,
        duration: returnFlightDuration,
        aircraft: 'Airbus A320',
        class: 'Economy'
      } : null,
      passengers: currentFormData.passengers,
      pricing: {
        basePrice,
        taxes,
        totalPrice
      },
      bookingReference: `TE${Math.floor(100000 + Math.random() * 900000)}`
    };
    
    // Simulate API call delay
    setTimeout(() => {
      setFlightDetails(details);
      setBookingSuccess(true);
      setLoading(false);
      
      // Scroll to the flight details section
      setTimeout(() => {
        const flightDetailsSection = document.getElementById('flight-details-section');
        if (flightDetailsSection) {
          flightDetailsSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      
      // Note: We're not resetting the form data so users can see what they entered
    }, 1500);
    
    // In a real app, we would check login and make API call:
    /*
    // Check if user is logged in
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
      navigate('/login', { state: { from: '/flights' } });
      return;
    }
    
    try {
      // Add user_id to the form data
      const bookingData = {
        ...formData,
        user_id: user.id
      };
      
      await bookFlight(bookingData);
      setBookingSuccess(true);
      
      // Reset form after successful booking
      setFormData({
        from_location: '',
        to_location: '',
        departure_date: '',
        return_date: '',
        passengers: 1,
        trip_type: 'round-trip'
      });
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        setBookingSuccess(false);
      }, 5000);
    } catch (err) {
      setError('Failed to book flight. Please try again.');
    }
    */
  };

  if (loading) {
    return <div className="container mt-5 text-center"><div className="spinner-border" role="status"></div></div>;
  }

  // Popular flight routes in India
  const popularRoutes = [
    {
      id: 1,
      from: 'Delhi',
      to: 'Mumbai',
      image: 'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      price: '₹4,999',
      duration: '2h 10m'
    },
    {
      id: 2,
      from: 'Bangalore',
      to: 'Goa',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      price: '₹3,499',
      duration: '1h 15m'
    },
    {
      id: 3,
      from: 'Chennai',
      to: 'Kolkata',
      image: 'https://images.unsplash.com/photo-1558431382-27e303142255?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      price: '₹5,299',
      duration: '2h 30m'
    },
    {
      id: 4,
      from: 'Mumbai',
      to: 'Jaipur',
      image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      price: '₹3,799',
      duration: '1h 45m'
    }
  ];

  // Customer testimonials
  const testimonials = [
    {
      id: 1,
      name: 'Ananya Sharma',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      rating: 5,
      text: 'The Incredible Bharat made booking my flight from Delhi to Mumbai so simple! The interface is intuitive and I found a great deal in minutes. Will definitely use again for my next trip.'
    },
    {
      id: 2,
      name: 'Rahul Verma',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      rating: 5,
      text: 'I was able to book my entire family vacation to Kerala through The Incredible Bharat. The flight options were extensive and the prices were better than other sites I checked.'
    },
    {
      id: 3,
      name: 'Priya Patel',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      rating: 4,
      text: 'The domestic flight booking process was smooth and hassle-free. Customer service was also very responsive when I needed to make changes to my reservation for my trip to Varanasi.'
    }
  ];

  return (
    <div className="flight-booking-container">
      {/* Hero Section */}
      <section className="flight-hero">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 flight-hero-content">
              <h1 className="display-4 fw-bold mb-4">Explore India by Air</h1>
              <p className="lead mb-4">Discover the best deals on domestic flights to destinations across India. Book with confidence with our price match guarantee.</p>
              <div className="d-flex align-items-center mb-4">
                <div className="me-4">
                  <i className="bi bi-check-circle-fill text-success me-2"></i>
                  <span>No booking fees</span>
                </div>
                <div className="me-4">
                  <i className="bi bi-check-circle-fill text-success me-2"></i>
                  <span>Free cancellation</span>
                </div>
                <div>
                  <i className="bi bi-check-circle-fill text-success me-2"></i>
                  <span>24/7 support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <div className="container">
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}
        
        {bookingSuccess && (
          <div className="alert alert-success" role="alert">
            Flight booked successfully! Check your email for confirmation.
          </div>
        )}
        
        <div className="card booking-card shadow-lg mb-5">
          <div className="card-body p-4">
            <h3 className="card-title text-center mb-4">Search for Flights</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <div className="form-check form-check-inline">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="trip_type"
                    id="roundTrip"
                    value="round-trip"
                    checked={formData.trip_type === 'round-trip'}
                    onChange={handleChange}
                  />
                  <label className="form-check-label" htmlFor="roundTrip">Round Trip</label>
                </div>
                <div className="form-check form-check-inline">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="trip_type"
                    id="oneWay"
                    value="one-way"
                    checked={formData.trip_type === 'one-way'}
                    onChange={handleChange}
                  />
                  <label className="form-check-label" htmlFor="oneWay">One Way</label>
                </div>
              </div>
              
              <div className="row g-3">
                <div className="col-md-6">
                  <label htmlFor="from_location" className="form-label">From</label>
                  <select
                    className="form-select"
                    id="from_location"
                    name="from_location"
                    value={formData.from_location}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select departure city</option>
                    {destinations.map(dest => (
                      <option key={dest.id} value={dest.code}>
                        {dest.city}, {dest.country} ({dest.code})
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="col-md-6">
                  <label htmlFor="to_location" className="form-label">To</label>
                  <select
                    className="form-select"
                    id="to_location"
                    name="to_location"
                    value={formData.to_location}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select destination city</option>
                    {destinations.map(dest => (
                      <option key={dest.id} value={dest.code}>
                        {dest.city}, {dest.country} ({dest.code})
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="col-md-6">
                  <label htmlFor="departure_date" className="form-label">Departure Date</label>
                  <input
                    type="date"
                    className="form-control"
                    id="departure_date"
                    name="departure_date"
                    value={formData.departure_date}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>
                
                {formData.trip_type === 'round-trip' && (
                  <div className="col-md-6">
                    <label htmlFor="return_date" className="form-label">Return Date</label>
                    <input
                      type="date"
                      className="form-control"
                      id="return_date"
                      name="return_date"
                      value={formData.return_date}
                      onChange={handleChange}
                      min={formData.departure_date || new Date().toISOString().split('T')[0]}
                      required={formData.trip_type === 'round-trip'}
                    />
                  </div>
                )}
                
                <div className={formData.trip_type === 'one-way' ? "col-md-6" : "col-md-12"}>
                  <label htmlFor="passengers" className="form-label">Passengers</label>
                  <select
                    className="form-select"
                    id="passengers"
                    name="passengers"
                    value={formData.passengers}
                    onChange={handleChange}
                    required
                  >
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Passenger' : 'Passengers'}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="d-grid mt-4">
                <button 
                  type="submit" 
                  className="btn btn-primary btn-lg"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Searching...
                    </>
                  ) : bookingSuccess ? (
                    <>
                      <i className="bi bi-check-circle-fill me-2"></i>
                      Flight Found!
                    </>
                  ) : 'Search Flights'}
                </button>
              </div>
            </form>
          </div>
        </div>
        
        {/* Flight Details Section */}
        {bookingSuccess && flightDetails && (
          <section id="flight-details-section" className="flight-details-section py-5 bg-light">
            <div className="container">
              <div className="card shadow-lg border-0 mb-5">
                <div className="card-header bg-primary text-white py-3">
                  <div className="d-flex justify-content-between align-items-center">
                    <h3 className="mb-0">
                      <i className="bi bi-check-circle-fill me-2"></i>
                      Flight Booking Confirmed
                    </h3>
                    <span className="badge bg-light text-primary fs-6">
                      Booking Reference: {flightDetails.bookingReference}
                    </span>
                  </div>
                </div>
                <div className="card-body p-4">
                  <div className="row mb-4">
                    <div className="col-md-6">
                      <h4 className="mb-3">Passenger Information</h4>
                      <p className="mb-1">
                        <strong>Number of Passengers:</strong> {flightDetails.passengers}
                      </p>
                      <p className="mb-1">
                        <strong>Class:</strong> {flightDetails.outbound.class}
                      </p>
                    </div>
                    <div className="col-md-6 text-md-end">
                      <h4 className="mb-3">Price Details</h4>
                      <p className="mb-1">
                        <strong>Base Fare:</strong> ${flightDetails.pricing.basePrice.toFixed(2)}
                      </p>
                      <p className="mb-1">
                        <strong>Taxes & Fees:</strong> ${flightDetails.pricing.taxes.toFixed(2)}
                      </p>
                      <p className="mb-1 fs-5 text-primary">
                        <strong>Total Price:</strong> ${flightDetails.pricing.totalPrice.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  
                  <hr className="my-4" />
                  
                  {/* Outbound Flight */}
                  <div className="flight-card mb-4">
                    <div className="d-flex align-items-center mb-3">
                      <div className="flight-icon me-3">
                        <i className="bi bi-airplane-fill text-primary fs-3"></i>
                      </div>
                      <h4 className="mb-0">Outbound Flight</h4>
                    </div>
                    
                    <div className="card">
                      <div className="card-body">
                        <div className="row align-items-center">
                          <div className="col-md-3">
                            <div className="text-center text-md-start">
                              <p className="mb-1 text-muted">
                                <small>{flightDetails.outbound.date}</small>
                              </p>
                              <h5 className="mb-0">{flightDetails.outbound.departureTime}</h5>
                              <p className="mb-0 fs-5">{flightDetails.outbound.from}</p>
                            </div>
                          </div>
                          
                          <div className="col-md-6">
                            <div className="flight-path">
                              <div className="d-flex flex-column align-items-center">
                                <div className="flight-duration mb-2">
                                  {flightDetails.outbound.duration}
                                </div>
                                <div className="flight-line"></div>
                                <div className="flight-details mt-2 text-center">
                                  <span className="badge bg-primary mb-2">{flightDetails.outbound.flightNumber}</span>
                                  <p className="mb-0 text-muted small">{flightDetails.outbound.aircraft}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="col-md-3">
                            <div className="text-center text-md-end">
                              <p className="mb-1 text-muted">
                                <small>{flightDetails.outbound.date}</small>
                              </p>
                              <h5 className="mb-0">{flightDetails.outbound.arrivalTime}</h5>
                              <p className="mb-0 fs-5">{flightDetails.outbound.to}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Return Flight (if round-trip) */}
                  {flightDetails.return && (
                    <div className="flight-card">
                      <div className="d-flex align-items-center mb-3">
                        <div className="flight-icon me-3">
                          <i className="bi bi-airplane-fill text-primary fs-3" style={{ transform: 'rotate(180deg)' }}></i>
                        </div>
                        <h4 className="mb-0">Return Flight</h4>
                      </div>
                      
                      <div className="card">
                        <div className="card-body">
                          <div className="row align-items-center">
                            <div className="col-md-3">
                              <div className="text-center text-md-start">
                                <p className="mb-1 text-muted">
                                  <small>{flightDetails.return.date}</small>
                                </p>
                                <h5 className="mb-0">{flightDetails.return.departureTime}</h5>
                                <p className="mb-0 fs-5">{flightDetails.return.from}</p>
                              </div>
                            </div>
                            
                            <div className="col-md-6">
                              <div className="flight-path">
                                <div className="d-flex flex-column align-items-center">
                                  <div className="flight-duration mb-2">
                                    {flightDetails.return.duration}
                                  </div>
                                  <div className="flight-line"></div>
                                  <div className="flight-details mt-2 text-center">
                                    <span className="badge bg-primary mb-2">{flightDetails.return.flightNumber}</span>
                                    <p className="mb-0 text-muted small">{flightDetails.return.aircraft}</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            <div className="col-md-3">
                              <div className="text-center text-md-end">
                                <p className="mb-1 text-muted">
                                  <small>{flightDetails.return.date}</small>
                                </p>
                                <h5 className="mb-0">{flightDetails.return.arrivalTime}</h5>
                                <p className="mb-0 fs-5">{flightDetails.return.to}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div className="mt-4 text-center">
                    <p className="text-muted mb-4">
                      A confirmation email has been sent to your registered email address.
                      You can also download your e-ticket or manage your booking using the options below.
                    </p>
                    <div className="d-flex justify-content-center gap-3 flex-wrap">
                      <button className="btn btn-outline-primary">
                        <i className="bi bi-download me-2"></i>
                        Download E-Ticket
                      </button>
                      <button className="btn btn-outline-primary">
                        <i className="bi bi-gear me-2"></i>
                        Manage Booking
                      </button>
                      <button 
                        className="btn btn-primary"
                        onClick={() => {
                          setBookingSuccess(false);
                          setFlightDetails(null);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                      >
                        <i className="bi bi-plus-circle me-2"></i>
                        Book Another Flight
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
        
        {/* Popular Routes Section */}
        <section className="popular-routes">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold mb-3">Popular Flight Routes</h2>
            <p className="lead text-muted">Explore our most booked destinations with exclusive deals</p>
          </div>
          <div className="row g-4">
            {popularRoutes.map(route => (
              <div key={route.id} className="col-md-6 col-lg-3">
                <div className="card route-card h-100">
                  <img src={route.image} className="card-img-top" alt={`${route.from} to ${route.to}`} />
                  <div className="card-body">
                    <div className="route-info">
                      <div className="route-cities">{route.from} → {route.to}</div>
                      <div className="route-price">{route.price}</div>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <span className="text-muted"><i className="bi bi-clock me-1"></i> {route.duration}</span>
                      <span className="badge bg-success">Direct</span>
                    </div>
                    <button className="btn btn-outline-primary w-100">View Deals</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Flight Information Section */}
        <div className="flight-info">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold mb-3">Why Book With Us?</h2>
            <p className="lead text-muted">We're committed to making your travel experience exceptional</p>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-body text-center">
                  <i className="bi bi-shield-check feature-icon"></i>
                  <h5 className="card-title">Secure Booking</h5>
                  <p className="card-text">Your payment and personal information are always protected with industry-leading encryption technology.</p>
                  <hr className="my-4" />
                  <div className="d-flex justify-content-center">
                    <img src="https://cdn.pixabay.com/photo/2021/02/10/16/54/ssl-6002731_960_720.png" alt="Security Badges" height="40" className="mx-2" />
                    <img src="https://cdn.pixabay.com/photo/2018/05/08/21/29/paypal-3384015_960_720.png" alt="PayPal" height="40" className="mx-2" />
                    <img src="https://cdn.pixabay.com/photo/2015/05/26/09/37/paypal-784404_960_720.png" alt="Credit Cards" height="40" className="mx-2" />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-body text-center">
                  <i className="bi bi-currency-dollar feature-icon"></i>
                  <h5 className="card-title">Best Price Guarantee</h5>
                  <p className="card-text">Find a lower price? We'll match it and give you an additional 10% discount on your booking.</p>
                  <hr className="my-4" />
                  <div className="text-center">
                    <div className="mb-2 fs-1 text-primary fw-bold">110%</div>
                    <div className="text-muted">Price Match Guarantee</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-body text-center">
                  <i className="bi bi-headset feature-icon"></i>
                  <h5 className="card-title">24/7 Support</h5>
                  <p className="card-text">Our customer service team is available around the clock to assist you with any questions or concerns.</p>
                  <hr className="my-4" />
                  <div className="d-flex justify-content-center align-items-center">
                    <div className="me-3">
                      <div className="text-muted mb-1">Call us</div>
                      <div className="fw-bold">1-800-TRAVEL</div>
                    </div>
                    <div>
                      <div className="text-muted mb-1">Email</div>
                      <div className="fw-bold">support@travelease.com</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials Section */}
        <section className="testimonials">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold mb-3">What Our Customers Say</h2>
            <p className="lead text-muted">Thousands of travelers trust us for their flight bookings</p>
          </div>
          <div className="row g-4">
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className="col-md-4">
                <div className="testimonial-card h-100">
                  <div className="d-flex align-items-center mb-4">
                    <img src={testimonial.avatar} alt={testimonial.name} className="testimonial-avatar" />
                    <div>
                      <h5 className="mb-0">{testimonial.name}</h5>
                      <div className="text-muted">Verified Customer</div>
                    </div>
                  </div>
                  <div className="testimonial-rating">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className={`bi bi-star${i < testimonial.rating ? '-fill' : ''}`}></i>
                    ))}
                  </div>
                  <p className="testimonial-quote">"{testimonial.text}"</p>
                  <div className="text-end">
                    <small className="text-muted">2 weeks ago</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <button className="btn btn-outline-primary btn-lg">Read More Reviews</button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default FlightBooking;