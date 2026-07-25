import api from '../api/auth';
import { clearStoredAuth } from '../utils/storage';

export const authService = {
  // Login method
  login: async (credentials) => {
    // credentials = { email, password }
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  // Register method (Name, Email, Password - Role is defaulted by backend Admin schema)
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  // Forgot password (email)
  forgotPassword: async (data) => {
    const response = await api.post('/auth/forgot-password', data);
    return response.data;
  },

  // Reset password (token, newPassword)
  resetPassword: async (data) => {
    const response = await api.post('/auth/reset-password', data);
    return response.data;
  },

  // Refresh Token
  refreshToken: async () => {
    const response = await api.post('/auth/refresh-token');
    return response.data;
  },

  // Logout method
  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch (e) {
      console.warn('Logout API warning (clearing client state regardless):', e.message);
    } finally {
      clearStoredAuth();
    }
  },

  // Ping Backend Health Check (/health -> resolves to /api/v1/health)
  pingBackend: async () => {
    const response = await api.get('/health');
    return response.data;
  },

  // Get Current Logged User details
  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  // Protected Route Test
  testProtectedRoute: async () => {
    const response = await api.get('/auth/protected-test');
    return response.data;
  },

  // Test Expired Token Scenario
  testExpiredToken: async () => {
    const response = await api.get('/auth/test-expired-token', {
      headers: { Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE2MDAwMDAwMDB9.invalid' }
    });
    return response.data;
  },

  // Test Invalid JWT Scenario
  testInvalidJwt: async () => {
    const response = await api.get('/auth/test-invalid-jwt', {
      headers: { Authorization: 'Bearer invalid_malformed_token_12345' }
    });
    return response.data;
  },

  // Extended API endpoints verification
  getProducts: async () => {
    const response = await api.get('/products');
    return response.data;
  },

  getServices: async () => {
    const response = await api.get('/services');
    return response.data;
  },

  getTestimonials: async () => {
    const response = await api.get('/testimonials');
    return response.data;
  },

  getCompanySettings: async () => {
    const response = await api.get('/settings/company');
    return response.data;
  }
};
