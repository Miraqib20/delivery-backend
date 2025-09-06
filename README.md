Delivery-Partner-API-Backend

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
git clone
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

API Endpoints

Partner APIs
POST /partner/register → Register a new partner
POST /partner/login → Login and receive JWT
GET /partner/profile → Fetch logged-in partner profile
PUT /partner/status → Update partner availability
PUT /partner/location → Update current location

Order APIs
GET /orders/available → List unassigned orders
POST /orders/:id/accept → Accept order
PUT /orders/:id/status → Update status (picked/delivered)
GET /orders/my-orders → View partner’s assigned orders

Earnings APIs
GET /earnings/today → Fetch today’s earnings summary
GET /earnings/history → Fetch historical earnings

Models

Partner → name, email, passwordHash, phone, status, location
Order → customer details, addresses, value, status, assignedPartnerId
Payment → partnerId, orderId, baseAmount, bonusAmount, totalAmount, deliveryTime

Example Flow

Register or login to obtain JWT

Fetch available orders

Accept an order → it is assigned to you

Deliver the order → payment is auto-created
Check earnings via today/history endpoint
