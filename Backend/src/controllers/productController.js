const asyncHandler = require('../utils/asyncHandler');
const Product = require('../models/productModel');

// @desc    Fetch all products with advanced search
// @route   GET /api/products
// @access  Public
const getProducts = asyncHandler(async (req, res) => {
  const pageSize = Number(req.query.pageSize) || 12;
  const page = Number(req.query.pageNumber) || 1;

  // Build search filters
  let filters = {};
  
  // Text search - matches in name or description
  if (req.query.keyword) {
    filters.$or = [
      { 
        name: { 
          $regex: req.query.keyword, 
          $options: 'i' 
        } 
      },
      { 
        description: { 
          $regex: req.query.keyword, 
          $options: 'i' 
        } 
      },
      { 
        brand: { 
          $regex: req.query.keyword, 
          $options: 'i' 
        } 
      }
    ];
  }

  // Category filter
  if (req.query.category) {
    filters.category = req.query.category;
  }

  // Subcategory filter
  if (req.query.subcategory) {
    filters.subcategory = req.query.subcategory;
  }
  
  // Brand filter
  if (req.query.brand) {
    filters.brand = req.query.brand;
  }

  // Price range filter
  if (req.query.minPrice || req.query.maxPrice) {
    filters.price = {};
    if (req.query.minPrice) filters.price.$gte = Number(req.query.minPrice);
    if (req.query.maxPrice) filters.price.$lte = Number(req.query.maxPrice);
  }

  // In stock filter
  if (req.query.inStock) {
    filters.countInStock = { $gt: 0 };
  }

  // Rating filter
  if (req.query.rating) {
    filters.rating = { $gte: Number(req.query.rating) };
  }

  // Featured filter
  if (req.query.featured === 'true') {
    filters.featured = true;
  }

  // Specification filters (handle dynamic specs)
  if (req.query.specs) {
    try {
      const specs = JSON.parse(req.query.specs);
      Object.keys(specs).forEach(key => {
        filters[`specs.${key}`] = specs[key];
      });
    } catch (error) {
      console.error('Error parsing specs:', error);
    }
  }

  // Handle compatibility search
  if (req.query.compatibility) {
    filters.compatibility = { $in: [req.query.compatibility] };
  }

  // Sort options
  let sortOption = {};
  switch(req.query.sortBy) {
    case 'price-asc':
      sortOption = { price: 1 };
      break;
    case 'price-desc':
      sortOption = { price: -1 };
      break;
    case 'rating':
      sortOption = { rating: -1 };
      break;
    case 'newest':
      sortOption = { createdAt: -1 };
      break;
    case 'oldest':
      sortOption = { createdAt: 1 };
      break;
    case 'name-asc':
      sortOption = { name: 1 };
      break;
    case 'name-desc':
      sortOption = { name: -1 };
      break;
    default:
      sortOption = { createdAt: -1 };
  }

  const count = await Product.countDocuments(filters);
  const products = await Product.find(filters)
    .limit(pageSize)
    .skip(pageSize * (page - 1))
    .sort(sortOption);

  // Get unique categories, brands for filters
  const categories = await Product.distinct('category');
  const brands = await Product.distinct('brand');

  res.json({ 
    products, 
    page, 
    pages: Math.ceil(count / pageSize),
    total: count,
    filters: {
      categories,
      brands
    }
  });
});

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    res.json(product);
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = asyncHandler(async (req, res) => {
  const {
    name,
    price,
    image,
    brand,
    category,
    subcategory,
    description,
    countInStock,
    specs,
    compatibility,
    featured
  } = req.body;

  const product = new Product({
    name,
    price,
    user: req.user._id,
    image,
    brand,
    category,
    subcategory,
    description,
    countInStock,
    specs,
    compatibility,
    featured: featured || false,
    numReviews: 0,
  });

  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
});

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = asyncHandler(async (req, res) => {
  const {
    name,
    price,
    description,
    image,
    brand,
    category,
    subcategory,
    countInStock,
    specs,
    compatibility,
    featured,
  } = req.body;

  const product = await Product.findById(req.params.id);

  if (product) {
    product.name = name || product.name;
    product.price = price || product.price;
    product.description = description || product.description;
    product.image = image || product.image;
    product.brand = brand || product.brand;
    product.category = category || product.category;
    product.subcategory = subcategory || product.subcategory;
    product.countInStock = countInStock !== undefined ? countInStock : product.countInStock;
    product.specs = specs || product.specs;
    product.compatibility = compatibility || product.compatibility;
    product.featured = featured !== undefined ? featured : product.featured;

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    await product.deleteOne();
    res.json({ message: 'Product removed' });
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

// @desc    Create new review
// @route   POST /api/products/:id/reviews
// @access  Private
const createProductReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;

  const product = await Product.findById(req.params.id);

  if (product) {
    const alreadyReviewed = product.reviews.find(
      (r) => r.user.toString() === req.user._id.toString()
    );

    if (alreadyReviewed) {
      res.status(400);
      throw new Error('Product already reviewed');
    }

    const review = {
      name: req.user.name,
      rating: Number(rating),
      comment,
      user: req.user._id,
    };

    product.reviews.push(review);

    product.numReviews = product.reviews.length;
    product.rating =
      product.reviews.reduce((acc, item) => item.rating + acc, 0) /
      product.reviews.length;

    await product.save();
    res.status(201).json({ message: 'Review added' });
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

// @desc    Get featured products
// @route   GET /api/products/featured
// @access  Public
const getFeaturedProducts = asyncHandler(async (req, res) => {
  const limit = Number(req.query.limit) || 5;
  const products = await Product.find({ featured: true }).limit(limit);
  res.json(products);
});

// @desc    Get products by category
// @route   GET /api/products/category/:category
// @access  Public
const getProductsByCategory = asyncHandler(async (req, res) => {
  const products = await Product.find({ category: req.params.category });
  res.json(products);
});

// @desc    Get product recommendations
// @route   GET /api/products/:id/recommendations
// @access  Public
const getProductRecommendations = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  // Get recommendations based on same category or compatibility
  const recommendations = await Product.find({
    _id: { $ne: req.params.id },
    $or: [
      { category: product.category },
      { compatibility: { $in: product.compatibility || [] } }
    ]
  })
  .limit(5)
  .sort({ rating: -1 });

  res.json(recommendations);
});

// @desc    Get search suggestions
// @route   GET /api/products/suggestions
// @access  Public
const getSearchSuggestions = asyncHandler(async (req, res) => {
  if (!req.query.keyword || req.query.keyword.length < 2) {
    return res.json([]);
  }

  const suggestions = await Product.find({
    name: { $regex: req.query.keyword, $options: 'i' }
  })
  .select('name category brand')
  .limit(10);

  res.json(suggestions);
});

// @desc    Get available filters data
// @route   GET /api/products/filters
// @access  Public
const getFiltersData = asyncHandler(async (req, res) => {
  const categories = await Product.distinct('category');
  const brands = await Product.distinct('brand');
  
  // Get price range
  const priceData = await Product.aggregate([
    {
      $group: {
        _id: null,
        minPrice: { $min: '$price' },
        maxPrice: { $max: '$price' }
      }
    }
  ]);
  
  const priceRange = priceData.length > 0 
    ? { min: priceData[0].minPrice, max: priceData[0].maxPrice } 
    : { min: 0, max: 0 };

  // Get subcategories by category
  let subcategories = {};
  for (const category of categories) {
    const subs = await Product.find({ category }).distinct('subcategory');
    if (subs.length > 0) {
      subcategories[category] = subs.filter(sub => sub); // Filter out null/empty values
    }
  }

  res.json({
    categories,
    brands,
    priceRange,
    subcategories
  });
});

module.exports = {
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
};