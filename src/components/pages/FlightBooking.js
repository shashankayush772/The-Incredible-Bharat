import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDestinations, bookFlight } from '../../services/api';
import './FlightBooking.css';

const FlightBooking = () => {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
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
    
    // For demo purposes, simulate successful booking without checking login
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

  return (
    <div className="flight-booking-container">
      <div className="container py-5">
        <h1 className="text-center mb-5">Book Your Flight</h1>
        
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
        
        <div className="card shadow-lg">
          <div className="card-body p-4">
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
                <button type="submit" className="btn btn-primary btn-lg">Search Flights</button>
              </div>
            </form>
          </div>
        </div>
        
        {/* Flight Information Section */}
        <div className="flight-info mt-5">
          <h2 className="text-center mb-4">Why Book With Us?</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-body text-center">
                  <i className="bi bi-shield-check feature-icon"></i>
                  <h5 className="card-title">Secure Booking</h5>
                  <p className="card-text">Your payment and personal information are always protected.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-body text-center">
                  <i className="bi bi-currency-dollar feature-icon"></i>
                  <h5 className="card-title">Best Price Guarantee</h5>
                  <p className="card-text">Find a lower price? We'll match it and give you an additional discount.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-body text-center">
                  <i className="bi bi-headset feature-icon"></i>
                  <h5 className="card-title">24/7 Support</h5>
                  <p className="card-text">Our customer service team is available around the clock to assist you.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightBooking;