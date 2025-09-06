require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const partnerRoutes = require('./routes/partnerRoutes');
const orderRoutes = require('./routes/orderRoutes');
const earningsRoutes = require('./routes/earningsRoutes');
const { generateRandomOrdersJob } = require('./utils/orderGenerator');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/deliver-db', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB Connected: deliver-db'))
.catch(err => console.error('❌ MongoDB Connection Error:', err));

// Optional: development model hot reload
if (process.env.NODE_ENV === 'development') {
  console.log('Development mode: clearing model cache for hot reload...');
  Object.keys(require.cache).forEach(key => {
    if (key.includes('/models/')) delete require.cache[key];
  });
}

// Routes
app.use('/partner', partnerRoutes);
app.use('/orders', orderRoutes);
app.use('/earnings', earningsRoutes);

// Health check route
app.get('/', (req, res) => res.send('🚀 Delivery backend is running!'));

// Start random order generator (optional)
generateRandomOrdersJob();

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
