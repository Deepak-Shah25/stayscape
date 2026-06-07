import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  getMe: () => API.get('/auth/me'),
};

export const listingsAPI = {
  getAll: (params) => API.get('/listings', { params }),
  getOne: (id) => API.get(`/listings/${id}`),
  create: (formData) => API.post('/listings', formData),
  update: (id, formData) => API.put(`/listings/${id}`, formData),
  delete: (id) => API.delete(`/listings/${id}`),
  getMyListings: () => API.get('/listings/owner/my-listings'),
};

export const reviewsAPI = {
  add: (listingId, data) => API.post(`/reviews/${listingId}`, data),
  delete: (reviewId) => API.delete(`/reviews/${reviewId}`),
};

export const wishlistAPI = {
  get: () => API.get('/wishlist'),
  add: (listingId) => API.post(`/wishlist/${listingId}`),
  remove: (listingId) => API.delete(`/wishlist/${listingId}`),
};

export default API;
