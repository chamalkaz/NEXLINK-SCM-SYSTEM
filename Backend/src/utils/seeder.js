const mongoose = require('mongoose');
const dotenv = require('dotenv');
const colors = require('colors');
const users = require('../data/users');
const products = require('../data/products');
const User = require('../models/userModel');
const Product = require('../models/productModel');
const Order = require('../models/orderModel');
const connectDB = require('../config/db');
const logger = require('./logger');

dotenv.config();

const importData = async () => {
  try {
    await connectDB();
    
    // Clear all data
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    // Insert users
    const createdUsers = await User.insertMany(users);
    const adminUser = createdUsers[0]._id; // First user is admin

    // Add admin user reference to products
    const sampleProducts = products.map(product => {
      return { ...product, user: adminUser };
    });

    // Insert products
    await Product.insertMany(sampleProducts);

    logger.info('Data Imported!');
    process.exit();
  } catch (error) {
    logger.error(`${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB();
    
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    logger.info('Data Destroyed!');
    process.exit();
  } catch (error) {
    logger.error(`${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}