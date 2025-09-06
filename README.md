Delivery Partner API Backend

Overview
This is a Node.js + Express + MongoDB backend for a Delivery Partner system. It manages partners, orders, earnings, and payments with JWT authentication.

Features
• Partner registration and login with JWT authentication
• Partner profile, status, and location updates
• Order lifecycle: available → assigned → picked → delivered
• Automatic earnings calculation and payment recording
• Daily and historical earnings endpoints
• Random order generator for demo/testing

Tech Stack
• Node.js + Express
• MongoDB + Mongoose
• JWT Authentication
• Nodemon (development)

Setup

Clone the repository
git clone https://github.com/yourusername/delivery-backend.git

cd delivery-backend

Install dependencies
npm install

Create a .env file in the root directory
MONGO_URI=mongodb://localhost:27017/deliverydb
JWT_SECRET=your_secret_key
PORT=3000

Start the server
Development: npm run dev
Production: npm start

Project Structure
src/
app.js → main server file
routes/ → API routes
controllers/ → business logic
models/ → Mongoose models
middleware/ → authentication middleware
utils/ → order generator

API Documentation

Authentication
All protected routes require the Authorization header:
Authorization: Bearer <your_token>

Partner APIs
POST /partner/register → Register a new partner
POST /partner/login → Login partner and receive JWT
GET /partner/profile → Get logged-in partner profile
PUT /partner/status → Update partner availability (online/offline)
PUT /partner/location → Update current location (lat/lng)

Order APIs
GET /orders/available → Fetch unassigned (pending) orders
POST /orders/:id/accept → Accept an order (assigns it to logged-in partner)
PUT /orders/:id/status → Update order status (picked / delivered)
GET /orders/my-orders → Fetch all orders assigned to the logged-in partner

Earnings APIs
GET /earnings/today → Get today’s total earnings summary
GET /earnings/history → Fetch historical earnings

Models
Partner → name, email, passwordHash, phone, status, location
Order → customer details, pickup/delivery addresses, value, status, assignedPartnerId
Payment → partnerId, orderId, baseAmount, bonusAmount, totalAmount, deliveryTime

Example Flow

Register or login partner → obtain JWT

Fetch available orders → choose one

Accept the order → it becomes assigned

Update order status to delivered → triggers payment creation

Check today’s earnings or history

Deployment
Free hosting options include Render, Railway, and Cyclic.

Deliverables
• Public GitHub repository
• API documentation (this file)
• Demo data (via seeding or generator)
• Postman collection (optional)
• Logging and validation (optional)
