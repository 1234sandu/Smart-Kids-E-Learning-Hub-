// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const API_ENDPOINTS = {
  // Kids endpoints
  REGISTER_KID: `${API_BASE_URL}/api/kids`,
  GET_DASHBOARD: (kidId) => `${API_BASE_URL}/api/kids/${kidId}/dashboard`,
  GET_ALL_KIDS: `${API_BASE_URL}/api/kids`,

  // Health check
  HEALTH: `${API_BASE_URL}/health`,
};

export default API_BASE_URL;
