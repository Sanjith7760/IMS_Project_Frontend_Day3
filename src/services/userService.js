import api from './api';

export const userService = {
  getAllUsers: async () => {
    try {
      const response = await api.get('/api/users');
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  getUserById: async (id) => {
    try {
      const response = await api.get(`/api/users/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  createUser: async (userData) => {
    try {
      const response = await api.post('/api/users', userData);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data || error.message };
    }
  },

  updateUser: async (id, userData) => {
    try {
      const response = await api.put(`/api/users/${id}`, userData);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data || error.message };
    }
  },

  deleteUser: async (id) => {
    try {
      await api.delete(`/api/users/${id}`);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};