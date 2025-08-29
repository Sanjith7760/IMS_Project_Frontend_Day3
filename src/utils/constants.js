export const API_BASE_URL = 'http://localhost:8080';

export const ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  
  // Products
  PRODUCTS: '/api/products',
  PRODUCTS_LOW_STOCK: '/api/products/low-stock',
  
  // Suppliers
  SUPPLIERS: '/api/suppliers',
  
  // Inventory
  INVENTORY: '/api/inventory',
  INVENTORY_LOW_STOCK: '/api/inventory/low-stock',
  
  // Purchase Orders
  PURCHASE_ORDERS: '/api/purchase-orders',
  PURCHASE_ORDERS_APPROVE: '/api/purchase-orders/{id}/approve',
  PURCHASE_ORDERS_RECEIVE: '/api/purchase-orders/{id}/receive',
  
  // Sales
  SALES: '/api/sales',
  SALES_HISTORY: '/api/sales/history',
  
  // Reports
  REPORTS_SALES_DAILY: '/api/reports/sales/daily',
  REPORTS_SALES: '/api/reports/sales',
  REPORTS_STOCK_MONTHLY: '/api/reports/stock/monthly',
  REPORTS_TOP_PRODUCTS: '/api/reports/top-products',
  
  // Users
  USERS: '/api/users'
};

export const ROLES = {
  ADMIN: 'ROLE_ADMIN',
  MANAGER: 'ROLE_MANAGER',
  SALES: 'ROLE_SALES'
};

export const PURCHASE_ORDER_STATUS = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  RECEIVED: 'RECEIVED'
};

export const STOCK_THRESHOLDS = {
  LOW_STOCK: 10,
  OUT_OF_STOCK: 0
};

export const MESSAGES = {
  LOGIN_SUCCESS: 'Login successful!',
  LOGIN_ERROR: 'Invalid credentials',
  LOGOUT_SUCCESS: 'Logged out successfully',
  SAVE_SUCCESS: 'Saved successfully!',
  DELETE_SUCCESS: 'Deleted successfully!',
  ERROR_GENERIC: 'An error occurred. Please try again.',
  NETWORK_ERROR: 'Network error. Please check your connection.'
};

export const COLORS = {
  PRIMARY: '#007bff',
  SUCCESS: '#28a745',
  WARNING: '#ffc107',
  DANGER: '#dc3545',
  INFO: '#17a2b8'
};