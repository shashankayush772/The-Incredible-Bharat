# The Incredible Bharat 🇮🇳

A full-stack travel booking web application for exploring India — featuring domestic flight booking, Indian hotel reservations, and an AI-powered India Travel Guide built with Google Gemini.

## Features

- **Domestic Flight Booking** — Search and book flights between major Indian cities
- **Indian Hotel Reservations** — Browse and book hotels across India with real-time listings
- **AI Travel Guide** — Get personalized travel recommendations powered by Google Gemini AI
- **User Authentication** — Register and login functionality with session management
- **Contact Form** — Reach out with queries or feedback
- **Responsive Design** — Works seamlessly on desktop and mobile devices

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, React Router v7, Bootstrap 5 |
| Backend | Node.js, Express 5 |
| Database | SQLite3 |
| AI | Google Gemini API (`@google/generative-ai`) |

## Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- A **Google Gemini API key** ([Get one here](https://aistudio.google.com/apikey))

## Setup & Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/koron.git
   cd koron
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Open `.env` and add your Gemini API key:
   ```
   REACT_APP_GEMINI_API_KEY=your_actual_api_key
   ```

4. **Run the application**
   ```bash
   # Start both frontend and backend together
   npm run dev

   # Or start them separately:
   npm run server    # Backend on http://localhost:5001
   npm start         # Frontend on http://localhost:3000
   ```

5. **Open in browser**
   - Frontend: [http://localhost:3000](http://localhost:3000)
   - Backend API: [http://localhost:5001](http://localhost:5001)

## Project Structure

```
koron/
├── public/              # Static assets & HTML template
├── src/
│   ├── components/
│   │   ├── layout/      # Navbar, Footer
│   │   └── pages/       # Home, FlightBooking, HotelBooking,
│   │                      AIAdvisor, About, Contact, Login, Register
│   ├── services/
│   │   ├── api.js       # Backend API service layer
│   │   └── geminiService.js  # Gemini AI integration
│   ├── App.js           # Root component with routing
│   └── index.js         # React entry point
├── server.js            # Express backend server
├── start-app.js         # Dev launcher (runs both servers)
├── database.sqlite      # SQLite database (auto-created)
└── .env                 # Environment variables (not in repo)
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/register` | Register a new user |
| POST | `/api/login` | Authenticate user |
| POST | `/api/flights/book` | Book a flight |
| GET | `/api/flights/destinations` | Get available destinations |
| GET | `/api/flights/user/:userId` | Get user's flight bookings |
| POST | `/api/hotels/book` | Book a hotel |
| GET | `/api/hotels/list` | Get available hotels |
| GET | `/api/hotels/user/:userId` | Get user's hotel bookings |
| POST | `/api/contact` | Submit contact form |

## Demo Credentials

For testing the login functionality:
- **Username:** demo
- **Password:** password

## License

This project is for educational purposes.
