const Order = require('../models/orderModel');
const Product = require('../models/productModel');

/**
 * Create a new order
 * @param {Object} orderData - Order data
 * @param {string} userId - User ID
 * @returns {Promise<Object>} - Created order
 */
const createOrder = async (orderData, userId) => {
  try {
    const {
      orderItems,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
    } = orderData;

    if (!orderItems || orderItems.length === 0) {
      throw new Error('No order items');
    }

    // Check if products are in stock and update inventory
    for (const item of orderItems) {
      const product = await Product.findById(item.product);
      if (!product) {
        throw new Error(`Product not found: ${item.name}`);
      }
      
      if (product.countInStock < item.qty) {
        throw new Error(`${item.name} is out of stock. Only ${product.countInStock} available.`);
      }
      
      // Update stock
      product.countInStock -= item.qty;
      await product.save();
    }

    // Create order
    const order = new Order({
      orderItems,
      user: userId,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
    });

    const createdOrder = await order.save();
    return createdOrder;
  } catch (error) {
    throw error;
  }
};

/**
 * Get order by ID
 * @param {string} orderId - Order ID
 * @returns {Promise<Object>} - Order with user info
 */
const getOrderById = async (orderId) => {
  try {
    const order = await Order.findById(orderId).populate(
      'user',
      'name email'
    );

    if (!order) {
      throw new Error('Order not found');
    }

    return order;
  } catch (error) {
    throw error;
  }
};

/**
 * Update order payment status
 * @param {string} orderId - Order ID
 * @param {Object} paymentResult - Payment result data
 * @returns {Promise<Object>} - Updated order
 */
const updateOrderPayment = async (orderId, paymentResult) => {
  try {
    const order = await Order.findById(orderId);

    if (!order) {
      throw new Error('Order not found');
    }

    order.isPaid = true;
    order.paidAt = Date.now();
    order.paymentResult = paymentResult;

    const updatedOrder = await order.save();
    return updatedOrder;
  } catch (error) {
    throw error;
  }
};

/**
 * Update order delivery status
 * @param {string} orderId - Order ID
 * @returns {Promise<Object>} - Updated order
 */
const updateOrderDelivery = async (orderId) => {
  try {
    const order = await Order.findById(orderId);

    if (!order) {
      throw new Error('Order not found');
    }

    order.isDelivered = true;
    order.deliveredAt = Date.now();

    const updatedOrder = await order.save();
    return updatedOrder;
  } catch (error) {
    throw error;
  }
};

/**
 * Get orders for a specific user
 * @param {string} userId - User ID
 * @returns {Promise<Array>} - User's orders
 */
const getUserOrders = async (userId) => {
  try {
    const orders = await Order.find({ user: userId });
    return orders;
  } catch (error) {
    throw error;
  }
};

/**
 * Get all orders (admin)
 * @returns {Promise<Array>} - All orders with user info
 */
const getAllOrders = async () => {
  try {
    const orders = await Order.find({}).populate('user', 'id name');
    return orders;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  createOrder,
  getOrderById,
  updateOrderPayment,
  updateOrderDelivery,
  getUserOrders,
  getAllOrders,
};