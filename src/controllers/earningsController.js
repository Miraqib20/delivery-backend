// src/controllers/earningsController.js
const Payment = require('../models/Payment');

exports.getTodayEarnings = async (req, res) => {
  const start = new Date();
  start.setHours(0,0,0,0);
  const end = new Date();
  end.setHours(23,59,59,999);

  const payments = await Payment.find({ partnerId: req.partnerId, date: { $gte: start, $lte: end } });
  const total = payments.reduce((sum,p) => sum + p.totalAmount, 0);
  res.json({ total, payments });
};

exports.getEarningsHistory = async (req, res) => {
  const payments = await Payment.find({ partnerId: req.partnerId });
  res.json(payments);
};
