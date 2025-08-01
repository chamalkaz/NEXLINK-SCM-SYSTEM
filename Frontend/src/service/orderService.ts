import api from '@/service/api';

export const orderService = {
  // Create a new order
  async createOrder(orderData) {
    const response = await api.post('/orders', orderData);
    return response.data;
  },

  // Get user's orders
  async getMyOrders() {
    const response = await api.get('/orders/myorders');
    return response.data;
  },

  // Get order by ID
  async getOrderById(id) {
    const response = await api.get(`/orders/${id}`);
    return response.data;
  },

  // Update order to paid
  async payOrder(id, paymentResult) {
    const response = await api.put(`/orders/${id}/pay`, paymentResult);
    return response.data;
  }
};