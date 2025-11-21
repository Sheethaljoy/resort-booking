# Resort Booking Web App

A full-stack resort booking application with React.js frontend and Node.js/Express backend.

## Features

### Frontend
- Hero section with background and "Book Now" CTA
- Services section (Accommodation, Adventure Activities, Wellness & Spa)
- Gallery with resort images
- Footer with contact info and social links
- Responsive booking modal form
- Admin page to view all bookings
- Built with React.js, Vite, React Router, TypeScript, and Tailwind CSS

### Backend
- RESTful API with Express.js and plain JavaScript
- In-memory database (no external database required)
- Input validation and sanitization using express-validator
- CORS enabled for frontend integration
- Two main endpoints:
  - `POST /api/bookings` - Create new booking
  - `GET /api/bookings` - Fetch all bookings

## Quick Start

### Prerequisites
- Node.js 18+ and npm

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
PORT=5002
NODE_ENV=development
```

4. Start the server:
```bash
npm run dev
```

Backend will run on http://localhost:5002

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file:
```bash
VITE_API_URL=http://localhost:5002
```

4. Start the development server:
```bash
npm run dev
```

Frontend will run on http://localhost:3000

## Usage

1. Visit http://localhost:3000
2. Click "Book Now" to open the booking form
3. Fill in your details and submit
4. Visit http://localhost:3000/admin to view all bookings

## Database

The backend uses an in-memory database for simplicity. Data is stored in memory and will be lost when the server restarts. This is perfect for development and testing without needing to set up an external database.

## API Endpoints

### POST /api/bookings
Create a new booking

**Request Body:**
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "checkInDate": "2025-12-01",
  "checkOutDate": "2025-12-05",
  "guests": 2,
  "roomType": "deluxe",
  "specialRequests": "Ocean view preferred"
}
```

### GET /api/bookings
Fetch all bookings

**Response:**
```json
{
  "success": true,
  "bookings": [...]
}
```

## Deployment

### Frontend (Vercel)
```bash
cd frontend
vercel
```

### Backend (Render/Heroku)
1. Push code to GitHub
2. Connect repository to Render/Heroku
3. Set environment variables
4. Deploy

## Tech Stack

- **Frontend**: React.js, Vite, React Router DOM, TypeScript, Tailwind CSS, Axios
- **Backend**: Node.js, Express.js (ES Modules)
- **Validation**: express-validator
- **Database**: In-memory (no external database needed)
