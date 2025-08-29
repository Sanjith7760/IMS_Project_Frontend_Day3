import api from './api';

export const reportService = {
  getDailySalesReport: async () => {
    try {
      const response = await api.get('/api/reports/sales/daily');
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  getSalesReport: async (startDate, endDate) => {
    try {
      const response = await api.get(`/api/reports/sales?startDate=${startDate}&endDate=${endDate}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  getMonthlyStockTrends: async (year, month) => {
    try {
      const response = await api.get(`/api/reports/stock/monthly?year=${year}&month=${month}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  getTopProducts: async () => {
    try {
      const response = await api.get('/api/reports/top-products');
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};