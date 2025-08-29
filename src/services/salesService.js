import api from './api';

export const salesService = {
  getAllSales: async () => {
    try {
      const response = await api.get('/api/sales/history');
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  createSale: async (saleData) => {
    try {
      const response = await api.post('/api/sales', saleData);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data || error.message };
    }
  }
};