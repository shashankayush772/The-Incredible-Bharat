import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getHotels, bookHotel } from '../../services/api';
import './HotelBooking.css';

const HotelBooking = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    hotel_name: '',
    location: '',
    check_in_date: '',
    check_out_date: '',
    guests: 1
  });

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const data = await getHotels();
        setHotels(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load hotels. Please try again later.');
        setLoading(false);
      }
    };

    fetchHotels();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleHotelSelect = (hotel) => {
    setSelectedHotel(hotel);
    setFormData(prevState => ({
      ...prevState,
      hotel_name: hotel.name,
      location: hotel.location
    }));
    
    // Scroll to booking form
    document.getElementById('booking-form').scrollIntoView({ behavior: 'smooth' });
  };

  const handleClearSelection = () => {
    setSelectedHotel(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // For demo purposes, simulate successful booking without checking login
    setBookingSuccess(true);
    
    // Reset form after successful booking
    setFormData({
      hotel_name: '',
      location: '',
      check_in_date: '',
      check_out_date: '',
      guests: 1
    });
    
    setSelectedHotel(null);
    
    // Hide success message after 5 seconds
    setTimeout(() => {
      setBookingSuccess(false);
    }, 5000);
    
    // In a real app, we would check login and make API call:
    /*
    // Check if user is logged in
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
      navigate('/login', { state: { from: '/hotels' } });
      return;
    }
    
    try {
      // Add user_id to the form data
      const bookingData = {
        ...formData,
        user_id: user.id
      };
      
      await bookHotel(bookingData);
      setBookingSuccess(true);
      
      // Reset form after successful booking
      setFormData({
        hotel_name: '',
        location: '',
        check_in_date: '',
        check_out_date: '',
        guests: 1
      });
      
      setSelectedHotel(null);
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        setBookingSuccess(false);
      }, 5000);
    } catch (err) {
      setError('Failed to book hotel. Please try again.');
    }
    */
  };

  if (loading) {
    return <div className="container mt-5 text-center"><div className="spinner-border" role="status"></div></div>;
  }

  return (
    <div className="hotel-booking-container">
      {/* Hero Section */}
      <section className="hotel-hero">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 hotel-hero-content">
              <h1 className="display-4 fw-bold mb-4">Experience Incredible Indian Hospitality</h1>
              <p className="lead mb-4">From luxury palaces to serene retreats, discover the perfect accommodation for your journey through India.</p>
              <div className="d-flex align-items-center mb-4">
                <div className="me-4">
                  <i className="bi bi-check-circle-fill text-success me-2"></i>
                  <span>Best price guarantee</span>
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
      
      <div className="container py-5">
        <h1 className="text-center mb-5">Book Your Stay in India</h1>
        
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}
        
        {bookingSuccess && (
          <div className="alert alert-success" role="alert">
            Hotel booked successfully! Check your email for confirmation.
          </div>
        )}
        
        {/* Hotel Listings */}
        <div className="row mb-5">
          <div className="col-12">
            <h2 className="mb-4">Available Hotels</h2>
            <div className="row g-4">
              {hotels.map(hotel => (
                <div key={hotel.id} className="col-md-6 col-lg-4">
                  <div 
                    className={`card hotel-card h-100 ${selectedHotel?.id === hotel.id ? 'selected' : ''}`}
                    onClick={() => handleHotelSelect(hotel)}
                  >
                    <div className="hotel-card-clickable">
                      <img src={hotel.image} className="card-img-top" alt={hotel.name} />
                      <div className="card-body">
                        <div className="d-flex justify-content-between align-items-start mb-2">
                          <h5 className="card-title">{hotel.name}</h5>
                          <span className="badge bg-primary">₹{hotel.price}/night</span>
                        </div>
                        <p className="card-text"><i className="bi bi-geo-alt"></i> {hotel.location}</p>
                        <div className="d-flex justify-content-between align-items-center">
                          <div className="hotel-rating">
                            <i className="bi bi-star-fill"></i> {hotel.rating}
                          </div>
                          <button 
                            className="btn btn-outline-primary"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleHotelSelect(hotel);
                            }}
                          >
                            Select
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Booking Form */}
        <div id="booking-form" className="card shadow-lg mb-5">
          <div className="card-body p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h3 className="card-title mb-0">
                {selectedHotel ? `Book ${selectedHotel.name}` : 'Book Your Stay'}
              </h3>
              {selectedHotel && (
                <button 
                  className="btn btn-sm btn-outline-secondary"
                  onClick={handleClearSelection}
                >
                  Change Hotel
                </button>
              )}
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                {selectedHotel ? (
                  <div className="col-12 mb-3">
                    <div className="selected-hotel-info p-3 bg-light rounded">
                      <div className="d-flex align-items-center">
                        <img 
                          src={selectedHotel.image} 
                          alt={selectedHotel.name} 
                          className="selected-hotel-img me-3"
                        />
                        <div>
                          <h5 className="mb-1">{selectedHotel.name}</h5>
                          <p className="mb-1"><i className="bi bi-geo-alt"></i> {selectedHotel.location}</p>
                          <div className="d-flex align-items-center">
                            <span className="me-3">
                              <i className="bi bi-star-fill text-warning"></i> {selectedHotel.rating}
                            </span>
                            <span className="badge bg-primary">₹{selectedHotel.price}/night</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="col-md-6">
                      <label htmlFor="hotel_name" className="form-label">Hotel Name</label>
                      <input
                        type="text"
                        className="form-control"
                        id="hotel_name"
                        name="hotel_name"
                        value={formData.hotel_name}
                        onChange={handleChange}
                        required
                        placeholder="Enter hotel name"
                      />
                    </div>
                    
                    <div className="col-md-6">
                      <label htmlFor="location" className="form-label">Location</label>
                      <input
                        type="text"
                        className="form-control"
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        required
                        placeholder="Enter location"
                      />
                    </div>
                  </>
                )}
                
                <div className="col-md-6">
                  <label htmlFor="check_in_date" className="form-label">Check-in Date</label>
                  <input
                    type="date"
                    className="form-control"
                    id="check_in_date"
                    name="check_in_date"
                    value={formData.check_in_date}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>
                
                <div className="col-md-6">
                  <label htmlFor="check_out_date" className="form-label">Check-out Date</label>
                  <input
                    type="date"
                    className="form-control"
                    id="check_out_date"
                    name="check_out_date"
                    value={formData.check_out_date}
                    onChange={handleChange}
                    min={formData.check_in_date || new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>
                
                <div className="col-md-12">
                  <label htmlFor="guests" className="form-label">Number of Guests</label>
                  <select
                    className="form-select"
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    required
                  >
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="d-grid mt-4">
                <button 
                  type="submit" 
                  className="btn btn-primary btn-lg"
                  disabled={!selectedHotel && (!formData.hotel_name || !formData.location)}
                >
                  Book Now
                </button>
              </div>
            </form>
          </div>
        </div>
        
        {/* Hotel Amenities Section */}
        <div className="amenities-section">
          <h2 className="text-center mb-4">Standard Amenities</h2>
          <div className="row g-4">
            <div className="col-md-3 col-6">
              <div className="amenity-item text-center">
                <i className="bi bi-wifi"></i>
                <p>Free WiFi</p>
              </div>
            </div>
            <div className="col-md-3 col-6">
              <div className="amenity-item text-center">
                <i className="bi bi-cup-hot"></i>
                <p>Breakfast</p>
              </div>
            </div>
            <div className="col-md-3 col-6">
              <div className="amenity-item text-center">
                <i className="bi bi-water"></i>
                <p>Swimming Pool</p>
              </div>
            </div>
            <div className="col-md-3 col-6">
              <div className="amenity-item text-center">
                <i className="bi bi-p-square"></i>
                <p>Free Parking</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelBooking;