import api from './api';
import { jwtDecode } from 'jwt-decode'; // Make sure to install jwt-decode

export const authService = {
  login: async (username, password) => {
    try {
      const response = await api.post('/auth/login', { username, password });
      console.log('Login response:', response.data);
      
      // Handle different response structures
      const token = response.data.token || response.data.jwt || response.data.accessToken;
      
      // Extract user info - adjust based on your actual response
      const userData = {
        username: response.data.username || username,
        role: response.data.role || response.data.roles?.[0] || 'USER',
        email: response.data.email,
        id: response.data.id
      };
      
      if (!token) {
        throw new Error('No authentication token received');
      }
      
      // Store everything in localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('userRole', userData.role);
      localStorage.setItem('userData', JSON.stringify(userData));
      localStorage.setItem('username', userData.username);
      
      return { 
        success: true, 
        data: userData 
      };
    } catch (error) {
      console.error('Login error:', error);
      return { 
        success: false, 
        error: error.response?.data?.message || error.message || 'Login failed' 
      };
    }
  },

  // Add proper token validation
  validateToken: () => {
    const token = localStorage.getItem('token');
    if (!token) return false;
    
    try {
      const decoded = jwtDecode(token);
      const currentTime = Date.now() / 1000;
      return decoded.exp > currentTime;
    } catch (error) {
      console.error('Token validation error:', error);
      return false;
    }
  },

  getCurrentUser: () => {
    if (!authService.validateToken()) {
      authService.logout();
      return null;
    }
    
    const userData = localStorage.getItem('userData');
    return userData ? JSON.parse(userData) : {
      username: localStorage.getItem('username'),
      role: localStorage.getItem('userRole')
    };
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userData');
    localStorage.removeItem('username');
  }
};