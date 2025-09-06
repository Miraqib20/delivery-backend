// src/utils/orderGenerator.js
const Order = require('../models/Order');

const names = ["Rahul","Anita","Vikram","Sonia"];
const streets = ["MG Road","Park Street","1st Avenue","Sector 21"];
const random = arr => arr[Math.floor(Math.random()*arr.length)];

const generateRandomOrder = async () => {
  const order = new Order({
    customerName: random(names),
    customerPhone: `9${Math.floor(100000000 + Math.random()*900000000)}`,
    pickupAddress: random(streets),
    deliveryAddress: random(streets),
    orderValue: Math.floor(100 + Math.random()*400)
  });
  await order.save();
  console.log('Random order created:', order._id);
};

exports.generateRandomOrdersJob = () => {
  setInterval(generateRandomOrder, 2*60*1000 + Math.random()*60*1000); // every 2-3 min
};
