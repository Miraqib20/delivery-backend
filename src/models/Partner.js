const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const partnerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  vehicleType: String,
  status: { type: String, enum: ['available', 'busy', 'offline'], default: 'offline' },
  password: { type: String, required: true },
  currentLocation: {
    latitude: Number,
    longitude: Number
  }
});

// Hash password before saving
partnerSchema.pre('save', async function(next) {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  next();
});

// Compare password method
partnerSchema.methods.comparePassword = function(password) {
  return bcrypt.compare(password, this.password);
};

module.exports = mongoose.models.Partner || mongoose.model('Partner', partnerSchema);
