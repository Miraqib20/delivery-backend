// src/routes/partnerRoutes.js
const express = require('express');
const router = express.Router();
const partnerController = require('../controllers/partnerController');
const { authMiddleware } = require('../middleware/authMiddleware');

router.post('/register', partnerController.register);
router.post('/login', partnerController.login);
router.get('/profile', authMiddleware, partnerController.getProfile);
router.put('/status', authMiddleware, partnerController.updateStatus);
router.put('/location', authMiddleware, partnerController.updateLocation);

module.exports = router;
