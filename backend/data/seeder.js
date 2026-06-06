const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Product = require('../models/Product');
const User = require('../models/User');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const products = require('./products');
const connectDB = require('../config/db');

connectDB();

const seedData = async () => {
  try {
    // Clear existing data
    await Product.deleteMany();
    await Order.deleteMany();
    await Cart.deleteMany();
    console.log('🗑️  Cleared existing data');

    // Seed products
    await Product.insertMany(products);
    console.log(`✅ Seeded ${products.length} products`);

    // Create admin user
    const adminExists = await User.findOne({ email: 'admin@shop.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin User',
        email: 'admin@shop.com',
        password: 'admin123',
        role: 'admin',
      });
      console.log('✅ Admin user created: admin@shop.com / admin123');
    }

    // Create demo user
    const demoExists = await User.findOne({ email: 'demo@shop.com' });
    if (!demoExists) {
      await User.create({
        name: 'Demo User',
        email: 'demo@shop.com',
        password: 'demo1234',
        role: 'user',
      });
      console.log('✅ Demo user created: demo@shop.com / demo1234');
    }

    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedData();
