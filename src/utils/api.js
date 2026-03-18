
import axios from 'axios';

const API_BASE = 'https://sproutsbackend-7eoo.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE,
});

// Add auth token to requests
api.interceptors.request.use(config => {
  const token = localStorage.getItem('sprouts-admin-token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
