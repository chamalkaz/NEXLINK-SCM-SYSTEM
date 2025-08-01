import api from '@/service/api';

export interface ProductResponse {
  _id: string;
  name: string;
  category: string;
  subcategory: string;
  image: string;
  price: number;
  rating: number;
  description: string;
  specs: Record<string, string>;
  countInStock: number;
  featured: boolean;
}

export const productService = {
  // Get all products with filtering/search/pagination
  async getProducts(params: {
    keyword?: string;
    category?: string;
    brand?: string;
    minPrice?: number;
    maxPrice?: number;
    rating?: number;
    pageNumber?: number;
    pageSize?: number;
    sortBy?: string;
  }) {
    const response = await api.get('/products', { params });
    return response.data;
  },

  // Get product by ID
  async getProductById(id: string) {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  // Get featured products
  async getFeaturedProducts() {
    const response = await api.get('/products/featured');
    return response.data;
  },

  // Get products by category
  async getProductsByCategory(category: string) {
    const response = await api.get(`/products/category/${category}`);
    return response.data;
  },

  // Get product recommendations
  async getProductRecommendations(id: string) {
    const response = await api.get(`/products/${id}/recommendations`);
    return response.data;
  },

  // Get search suggestions
  async getSearchSuggestions(keyword: string) {
    const response = await api.get(`/products/suggestions?keyword=${keyword}`);
    return response.data;
  },

  // Get filter data (categories, brands, price ranges)
  async getFiltersData() {
    const response = await api.get('/products/filters');
    return response.data;
  }
};