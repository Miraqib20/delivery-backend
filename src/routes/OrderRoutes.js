const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { authMiddleware } = require('../middleware/authMiddleware');

// Protected routes (require JWT)
router.get('/available', authMiddleware, orderController.getAvailableOrders);        // Get all pending orders
router.post('/:id/accept', authMiddleware, orderController.acceptOrder);            // Accept an order
router.put('/:id/status', authMiddleware, orderController.updateOrderStatus);       // Update only status
router.get('/my-orders', authMiddleware, orderController.getMyOrders);              // Orders for current partner
router.put('/:id', authMiddleware, orderController.updateOrder);                    // Update any field of an order
router.post('/create', authMiddleware, orderController.createOrder);                // Create manual order (protected)

// Public route for testing (no auth)
router.post('/random', orderController.createRandomOrder);                          // Create random order

module.exports = router;
