const express = require('express');
const router = express.Router();
const {
  addOrderItems,
  getOrderById,
  updateOrderToPaid,
  updateOrderToPaidByAdmin,
  updateOrderToDelivered,
  getMyOrders,
  getOrders,
  deleteOrder
} = require('../controllers/orderController');
const { protect, admin } = require('../middlewares/authMiddleware');
const { generateInvoice } = require('../controllers/invoiceController');

// Get all orders (admin) / Create new order
router
  .route('/')
  .get(protect, admin, getOrders)
  .post(protect, addOrderItems);

// Get logged in user's orders
router.route('/myorders').get(protect, getMyOrders);

// Get specific order
router.route('/:id')
  .get(protect, getOrderById)
  .delete(protect, admin, deleteOrder);

// Mark order as paid
// For user payment gateway
router.route('/:id/pay').put(protect, updateOrderToPaid);

// For admin to mark as paid (Cash on Delivery)
router.route('/:id/pay-admin').put(protect, admin, updateOrderToPaidByAdmin);

// Mark order as delivered
router.route('/:id/deliver').put(protect, admin, updateOrderToDelivered);

router.route('/:id/invoice').get(protect, admin, generateInvoice); // Notice using GET instead of POST

module.exports = router;