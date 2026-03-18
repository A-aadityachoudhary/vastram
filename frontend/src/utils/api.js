import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

API.interceptors.request.use(config => {
  const user = JSON.parse(localStorage.getItem('vastram_user') || 'null');
  if (user?.token) config.headers.Authorization = `Bearer ${user.token}`;
  return config;
});

export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  me: () => API.get('/auth/me'),
};

export const productAPI = {
  getAll: (params) => API.get('/products', { params }),
  getById: (id) => API.get(`/products/${id}`),
  create: (formData) => API.post('/products', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update: (id, formData) => API.put(`/products/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  delete: (id) => API.delete(`/products/${id}`),
};

export const orderAPI = {
  create: (data) => API.post('/orders', data),
  myOrders: () => API.get('/orders/myorders'),
  allOrders: () => API.get('/orders'),
  updateStatus: (id, status) => API.put(`/orders/${id}/status`, { orderStatus: status }),
};

export const reviewAPI = {
  getByProduct: (productId) => API.get(`/reviews/${productId}`),
  create: (productId, data) => API.post(`/reviews/${productId}`, data),
};

export const adminAPI = {
  stats: () => API.get('/admin/stats'),
  users: () => API.get('/admin/users'),
};

export default API;
