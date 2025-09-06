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

POST /partner/register → Register a new partner
Request

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "9876543210"
}


Response

{
  "message": "Partner registered successfully"
}


POST /partner/login → Login partner and receive JWT
Request

{
  "email": "john@example.com",
  "password": "password123"
}


Response

{
  "token": "<jwt_token>"
}


GET /partner/profile → Get logged-in partner profile
Headers: Authorization: Bearer <jwt_token>
Response

{
  "_id": "68bbcc7d7f945d3b9d6217bb",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "status": "online",
  "location": { "lat": 28.6139, "lng": 77.2090 }
}


PUT /partner/status → Update partner availability
Request

{
  "status": "online"
}


Response

{
  "message": "Status updated"
}


PUT /partner/location → Update current location
Request

{
  "lat": 28.6139,
  "lng": 77.2090
}


Response

{
  "message": "Location updated"
}


Order APIs

GET /orders/available → Fetch unassigned (pending) orders
Response

[
  {
    "_id": "68bb1957b5f7976f8178fdb6",
    "customerName": "Aqib",
    "pickupAddress": "MG Road",
    "deliveryAddress": "Sector 21",
    "orderValue": 470,
    "status": "pending"
  }
]


POST /orders/:id/accept → Accept an order
Response

{
  "message": "Order accepted",
  "orderId": "68bb1957b5f7976f8178fdb6"
}


PUT /orders/:id/status → Update order status
Request

{
  "status": "delivered"
}


Response

{
  "message": "Order status updated",
  "status": "delivered"
}


GET /orders/my-orders → Get all orders assigned to the logged-in partner
Response

[
  {
    "_id": "68bb1957b5f7976f8178fdb6",
    "customerName": "Aqib",
    "pickupAddress": "MG Road",
    "deliveryAddress": "Sector 21",
    "orderValue": 470,
    "status": "delivered"
  }
]


Earnings APIs

GET /earnings/today → Get today’s total earnings summary
Response

{
  "totalEarnings": 628,
  "completedOrders": 2
}


GET /earnings/history → Fetch historical earnings
Response

[
  {
    "date": "2025-09-05",
    "totalEarnings": 300,
    "completedOrders": 1
  },
  {
    "date": "2025-09-06",
    "totalEarnings": 328,
    "completedOrders": 1
  }
]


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
