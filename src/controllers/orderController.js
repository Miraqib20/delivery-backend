const Order = require('../models/Order');   // Capital O
const Partner = require('../models/Partner');
const Payment = require('../models/Payment');

// Get all available (pending) orders
exports.getAvailableOrders = async (req, res) => {
  try {
    const orders = await Order.find({ status: 'pending' });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Partner accepts an order
exports.acceptOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await Order.findById(id);
    if (!order || order.status !== 'pending')
      return res.status(400).json({ message: 'Order not available' });

    order.status = 'assigned';
    order.assignedPartnerId = req.partnerId;
    await order.save();

    await Partner.findByIdAndUpdate(req.partnerId, { status: 'busy' });
    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update order status (delivered/picked/etc.)
exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const order = await Order.findById(id);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    order.status = status;
    if (status === 'delivered') order.deliveredAt = new Date();
    await order.save();

    // Only create Payment if partner is assigned
    if (status === 'delivered') {
      if (!order.assignedPartnerId) {
        return res.status(400).json({ message: 'Order has no assigned partner' });
      }

      const deliveryTime = Math.floor((order.deliveredAt - order.createdAt) / 60000);
      const bonus = deliveryTime <= 30 ? 10 : 0;
      const total = 50 + bonus;

      await Payment.create({
        partnerId: order.assignedPartnerId,
        orderId: order._id,
        baseAmount: 50,
        bonusAmount: bonus,
        totalAmount: total,
        deliveryTime
      });

      await Partner.findByIdAndUpdate(order.assignedPartnerId, { status: 'available' });
    }

    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all orders assigned to the current partner
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ assignedPartnerId: req.partnerId });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create a random order
exports.createRandomOrder = async (req, res) => {
  try {
    const names = ["Aqib", "Muneeb", "Aishan", "Xubair"];
    const streets = ["MG Road", "Park Street", "1st Avenue", "Sector 21"];
    const random = arr => arr[Math.floor(Math.random() * arr.length)];

    let pickup = random(streets);
    let delivery;
    do {
      delivery = random(streets);
    } while (delivery === pickup); // avoid same pickup & delivery

    const order = await Order.create({
      customerName: random(names),
      customerPhone: `9${Math.floor(100000000 + Math.random() * 900000000)}`,
      pickupAddress: pickup,
      deliveryAddress: delivery,
      orderValue: Math.floor(100 + Math.random() * 400),
      status: 'pending'
    });

    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create a manual order
exports.createOrder = async (req, res) => {
  try {
    const { customerName, customerPhone, pickupAddress, deliveryAddress, orderValue } = req.body;

    if (!customerName || !customerPhone || !pickupAddress || !deliveryAddress || !orderValue) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const order = await Order.create({
      customerName,
      customerPhone,
      pickupAddress,
      deliveryAddress,
      orderValue,
      status: 'pending'
    });

    res.status(201).json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update any field of an existing order
exports.updateOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const order = await Order.findByIdAndUpdate(id, updates, { new: true });

    if (!order) return res.status(404).json({ message: 'Order not found' });

    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
