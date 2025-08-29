import api from './api';

export const productService = {
  getAllProducts: async () => {
    try {
      const response = await api.get('/api/products');
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  getProductById: async (id) => {
    try {
      const response = await api.get(`/api/products/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  createProduct: async (productData) => {
    try {
      const response = await api.post('/api/products', productData);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data || error.message };
    }
  },

  updateProduct: async (id, productData) => {
    try {
      const response = await api.put(`/api/products/${id}`, productData);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data || error.message };
    }
  },

  deleteProduct: async (id) => {
    try {
      await api.delete(`/api/products/${id}`);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  getLowStockProducts: async (threshold = 10) => {
    try {
      const response = await api.get(`/api/products/low-stock?threshold=${threshold}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};