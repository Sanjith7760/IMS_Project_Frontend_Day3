import api from './api';

export const inventoryService = {
  getInventory: async () => {
    try {
      const response = await api.get('/api/inventory');
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  getLowStockProducts: async () => {
    try {
      const response = await api.get('/api/inventory/low-stock');
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  updateStock: async (productId, quantity) => {
    try {
      const response = await api.put(`/api/inventory/${productId}?quantity=${quantity}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};