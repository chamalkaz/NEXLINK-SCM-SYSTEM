import api from '@/service/api';

export const adminProductService = {
    // Products
    async getProducts(page = 1) {
        const response = await api.get(`/products?pageNumber=${page}`);
        return response.data;
    },

    async createProduct(productData) {
        const response = await api.post('/products', productData);
        return response.data;
    },

    async updateProduct(id, productData) {
        const response = await api.put(`/products/${id}`, productData);
        return response.data;
    },

    async deleteProduct(id) {
        const response = await api.delete(`/products/${id}`);
        return response.data;
    },

    // Orders
    // FIXED: Allow an optional parameter for filtering
    async getOrders(filter = null) {
        // If a specific filter is provided, add it as a query parameter
        const queryString = filter && filter !== 'all' ? `?filter=${filter}` : '';
        const response = await api.get(`/orders${queryString}`);
        return response.data;
    },

    async getOrderById(id) {
        const response = await api.get(`/orders/${id}`);
        return response.data;
    },

    async markOrderAsDelivered(id) {
        const response = await api.put(`/orders/${id}/deliver`);
        return response.data;
    },

    async deleteOrder(id) {
        const response = await api.delete(`/orders/${id}`);
        return response.data;
    },

    // Users
    // Add or verify this method in your adminProductService
    async getUsers() {
        try {
            const response = await api.get('/users');
            return response.data;
        } catch (error) {
            console.error('Error fetching users:', error);
            throw error;
        }
    },

    async markOrderAsPaid(id, paymentDetails = {}) {
        const response = await api.put(`/orders/${id}/pay`, paymentDetails);
        return response.data;
    },

    async generateOrderInvoice(id) {
        try {
            // Use responseType: 'blob' for binary data like PDFs
            const response = await api.get(`/orders/${id}/invoice`, {
                responseType: 'blob'
            });
            return response;
        } catch (error) {
            console.error('Error generating invoice:', error);
            throw error;
        }
    },
    async deleteUser(userId) {
        try {
            const response = await api.delete(`/users/${userId}`);
            return response.data;
        } catch (error) {
            console.error("Error deleting user:", error);
            throw error;
        }
    }
};