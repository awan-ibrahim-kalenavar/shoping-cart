import axios from 'axios';

const API_BASE = '/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const users = {
  create: (data) => api.post('/users', data),
  list: () => api.get('/users'),
  login: (data) => api.post('/users/login', data),
  logout: () => api.post('/users/logout'),
};

export const items = {
  list: () => api.get('/items'),
  create: (data) => api.post('/items', data),
};

export const carts = {
  list: () => api.get('/carts'),
  addItems: (itemIds) => api.post('/carts', { itemIds }),
};

export const orders = {
  list: () => api.get('/orders'),
  create: (cartId) => api.post('/orders', cartId ? { cartId } : {}),
};

export default api;
