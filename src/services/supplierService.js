import api from './api';

export const supplierService = {
  getAllSuppliers: async () => {
    try {
      const response = await api.get('/api/suppliers');
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  getSupplierById: async (id) => {
    try {
      const response = await api.get(`/api/suppliers/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  createSupplier: async (supplierData) => {
    try {
      const response = await api.post('/api/suppliers', supplierData);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data || error.message };
    }
  },

  updateSupplier: async (id, supplierData) => {
    try {
      const response = await api.put(`/api/suppliers/${id}`, supplierData);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data || error.message };
    }
  },

  deleteSupplier: async (id) => {
    try {
      await api.delete(`/api/suppliers/${id}`);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};