// src/controllers/partnerController.js
const Partner = require('../models/Partner');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const JWT_SECRET = process.env.JWT_SECRET || 'secretkey';

exports.register = async (req, res) => {
  try {
    const { name, email, phone, vehicleType, password } = req.body;
    const existing = await Partner.findOne({ email });
    if(existing) return res.status(400).json({ message: 'Email already exists' });

    const partner = new Partner({ name, email, phone, vehicleType, password });
    await partner.save();
    res.status(201).json({ message: 'Partner registered', partnerId: partner._id });
  } catch(err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const partner = await Partner.findOne({ email });
    if(!partner) return res.status(400).json({ message: 'Invalid credentials' });

    const match = await bcrypt.compare(password, partner.password);
    if(!match) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: partner._id }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ token });
  } catch(err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const partner = await Partner.findById(req.partnerId).select('-password');
    if(!partner) return res.status(404).json({ message: 'Partner not found' });
    res.json(partner);
  } catch(err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const partner = await Partner.findByIdAndUpdate(req.partnerId, { status }, { new: true });
    res.json(partner);
  } catch(err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateLocation = async (req, res) => {
  try {
    const { latitude, longitude } = req.body;
    const partner = await Partner.findByIdAndUpdate(req.partnerId, { currentLocation: { latitude, longitude } }, { new: true });
    res.json(partner);
  } catch(err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
