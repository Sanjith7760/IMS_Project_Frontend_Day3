import api from './api';

export const purchaseOrderService = {
  getAllPurchaseOrders: async () => {
    try {
      const response = await api.get('/api/purchase-orders');
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  createPurchaseOrder: async (orderData) => {
    try {
      const response = await api.post('/api/purchase-orders', orderData);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data || error.message };
    }
  },

  approvePurchaseOrder: async (id) => {
    try {
      const response = await api.put(`/api/purchase-orders/${id}/approve`);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  receivePurchaseOrder: async (id) => {
    try {
      const response = await api.put(`/api/purchase-orders/${id}/receive`);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};