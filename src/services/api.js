import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Auth services
export const registerUser = async (userData) => {
  try {
    const response = await axios.post(`${API_URL}/register`, userData);
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : { error: 'Network error' };
  }
};

export const loginUser = async (credentials) => {
  try {
    const response = await axios.post(`${API_URL}/login`, credentials);
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : { error: 'Network error' };
  }
};

// Flight services
export const getDestinations = async () => {
  try {
    const response = await axios.get(`${API_URL}/flights/destinations`);
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : { error: 'Network error' };
  }
};

export const bookFlight = async (flightData) => {
  try {
    const response = await axios.post(`${API_URL}/flights/book`, flightData);
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : { error: 'Network error' };
  }
};

export const getUserFlights = async (userId) => {
  try {
    const response = await axios.get(`${API_URL}/flights/user/${userId}`);
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : { error: 'Network error' };
  }
};

// Hotel services
export const getHotels = async () => {
  try {
    const response = await axios.get(`${API_URL}/hotels/list`);
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : { error: 'Network error' };
  }
};

export const bookHotel = async (hotelData) => {
  try {
    const response = await axios.post(`${API_URL}/hotels/book`, hotelData);
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : { error: 'Network error' };
  }
};

export const getUserHotels = async (userId) => {
  try {
    const response = await axios.get(`${API_URL}/hotels/user/${userId}`);
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : { error: 'Network error' };
  }
};

// Contact service
export const submitContactForm = async (formData) => {
  try {
    const response = await axios.post(`${API_URL}/contact`, formData);
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : { error: 'Network error' };
  }
};