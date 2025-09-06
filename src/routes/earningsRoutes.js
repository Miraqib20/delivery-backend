// src/routes/earningsRoutes.js
const express = require('express');
const router = express.Router();
const earningsController = require('../controllers/earningsController');
const { authMiddleware } = require('../middleware/authMiddleware');

router.get('/today', authMiddleware, earningsController.getTodayEarnings);
router.get('/history', authMiddleware, earningsController.getEarningsHistory);

module.exports = router;
