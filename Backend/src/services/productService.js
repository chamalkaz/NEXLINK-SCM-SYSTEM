const Product = require('../models/productModel');

/**
 * Get all products with filtering, pagination, and sorting
 * @param {Object} filters - Filtering criteria
 * @param {number} pageSize - Number of products per page
 * @param {number} page - Current page
 * @param {Object} sort - Sorting criteria
 * @returns {Promise<Object>} - Products, pagination info
 */
const getAllProducts = async (filters = {}, pageSize = 12, page = 1, sort = { createdAt: -1 }) => {
  try {
    const count = await Product.countDocuments(filters);
    const products = await Product.find(filters)
      .limit(pageSize)
      .skip(pageSize * (page - 1))
      .sort(sort);
    
    return { 
      products, 
      page, 
      pages: Math.ceil(count / pageSize),
      total: count 
    };
  } catch (error) {
    throw new Error(`Error fetching products: ${error.message}`);
  }
};

/**
 * Get product by ID
 * @param {string} id - Product ID
 * @returns {Promise<Object>} - Product
 */
const getProductById = async (id) => {
  try {
    const product = await Product.findById(id);
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  } catch (error) {
    throw new Error(`Error fetching product: ${error.message}`);
  }
};

/**
 * Get featured products
 * @param {number} limit - Maximum number of products to return
 * @returns {Promise<Array>} - Featured products
 */
const getFeaturedProducts = async (limit = 5) => {
  try {
    const products = await Product.find({ featured: true }).limit(limit);
    return products;
  } catch (error) {
    throw new Error(`Error fetching featured products: ${error.message}`);
  }
};

/**
 * Get products by category
 * @param {string} category - Category name
 * @returns {Promise<Array>} - Products in category
 */
const getProductsByCategory = async (category) => {
  try {
    const products = await Product.find({ category });
    return products;
  } catch (error) {
    throw new Error(`Error fetching category products: ${error.message}`);
  }
};

/**
 * Create a new product
 * @param {Object} productData - Product data
 * @returns {Promise<Object>} - Created product
 */
const createProduct = async (productData) => {
  try {
    const product = new Product(productData);
    const createdProduct = await product.save();
    return createdProduct;
  } catch (error) {
    throw new Error(`Error creating product: ${error.message}`);
  }
};

/**
 * Update a product
 * @param {string} id - Product ID
 * @param {Object} productData - Updated product data
 * @returns {Promise<Object>} - Updated product
 */
const updateProduct = async (id, productData) => {
  try {
    const product = await Product.findById(id);
    
    if (!product) {
      throw new Error('Product not found');
    }
    
    Object.keys(productData).forEach(key => {
      if (productData[key] !== undefined) {
        product[key] = productData[key];
      }
    });
    
    const updatedProduct = await product.save();
    return updatedProduct;
  } catch (error) {
    throw new Error(`Error updating product: ${error.message}`);
  }
};

/**
 * Delete a product
 * @param {string} id - Product ID
 * @returns {Promise<Object>} - Deletion result
 */
const deleteProduct = async (id) => {
  try {
    const product = await Product.findById(id);
    
    if (!product) {
      throw new Error('Product not found');
    }
    
    await product.deleteOne();
    return { message: 'Product removed' };
  } catch (error) {
    throw new Error(`Error deleting product: ${error.message}`);
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  getFeaturedProducts,
  getProductsByCategory,
  createProduct,
  updateProduct,
  deleteProduct,
};