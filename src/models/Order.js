// src/models/Order.js
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  customerName: String,
  customerPhone: String,
  pickupAddress: String,
  deliveryAddress: String,
  orderValue: Number,
  status: { type: String, enum: ['pending', 'assigned', 'picked', 'delivered'], default: 'pending' },
  assignedPartnerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Partner' },
  createdAt: { type: Date, default: Date.now },
  deliveredAt: Date
});

module.exports = mongoose.models.Order || mongoose.model('Order', orderSchema);
