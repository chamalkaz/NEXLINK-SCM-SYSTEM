const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  createProductReview,
  getFeaturedProducts,
  getProductsByCategory,
  getProductRecommendations,
  getSearchSuggestions,
  getFiltersData
} = require('../controllers/productController');
const { protect, admin } = require('../middlewares/authMiddleware');

// Search suggestions (place this first to avoid conflict with other routes)
router.get('/suggestions', getSearchSuggestions);

// Get filters data
router.get('/filters', getFiltersData);

// Get featured products
router.get('/featured', getFeaturedProducts);

// Get products by category
router.get('/category/:category', getProductsByCategory);

// Get all products / Create new product
router
  .route('/')
  .get(getProducts)
  .post(protect, admin, createProduct);

// Get, update, delete single product
router
  .route('/:id')
  .get(getProductById)
  .put(protect, admin, updateProduct)
  .delete(protect, admin, deleteProduct);

// Add reviews to product
router.route('/:id/reviews').post(protect, createProductReview);

// Get product recommendations
router.route('/:id/recommendations').get(getProductRecommendations);

module.exports = router;