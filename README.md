Resort Booking Web App

A simple full-stack application for resort bookings, built with React (frontend) and Node/Express (backend).

Features
Frontend

Hero section with a Book Now button

Sections for services and a gallery

Responsive booking form (modal)

Admin page to view all bookings

Built using React, Vite, TypeScript, Tailwind CSS

Backend

Express.js API

In-memory data storage (no database setup needed)

Basic validation with express-validator

Endpoints:

POST /api/bookings – Add a booking

GET /api/bookings – Get all bookings

Setup
Backend
cd backend
npm install


Create a .env file:

PORT=5002
NODE_ENV=development


Start server:

npm run dev

Frontend
cd frontend
npm install


Create .env.local:

VITE_API_URL=http://localhost:5002


Start app:

npm run dev

How to Use

Open http://localhost:3000

Click Book Now and submit the form

View all bookings at /admin
