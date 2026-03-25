import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || '/api',
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// Auth
export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);
export const getMe = () => API.get('/auth/me');
export const updateProfile = (data) => API.put('/auth/update-profile', data);
export const changePassword = (data) => API.put('/auth/change-password', data);

// Scores
export const getScores = () => API.get('/scores');
export const addScore = (data) => API.post('/scores', data);
export const updateScore = (id, data) => API.put(`/scores/${id}`, data);
export const deleteScore = (id) => API.delete(`/scores/${id}`);

// Charities
export const getCharities = (params) => API.get('/charities', { params });
export const getCharity = (id) => API.get(`/charities/${id}`);
export const createCharity = (data) => API.post('/charities', data);
export const updateCharity = (id, data) => API.put(`/charities/${id}`, data);
export const deleteCharity = (id) => API.delete(`/charities/${id}`);

// Draws
export const getDraws = () => API.get('/draws');
export const getUpcomingDraw = () => API.get('/draws/upcoming');
export const getDraw = (id) => API.get(`/draws/${id}`);
export const getMyWinnings = () => API.get('/draws/my-winnings');

// Admin Draws
export const adminGetDraws = () => API.get('/draws/admin/all');
export const createDraw = (data) => API.post('/draws', data);
export const simulateDraw = (id) => API.post(`/draws/${id}/simulate`);
export const publishDraw = (id) => API.post(`/draws/${id}/publish`);
export const verifyWinner = (drawId, winnerId, status) => API.put(`/draws/${drawId}/winners/${winnerId}/verify`, { status });
export const markPaid = (drawId, winnerId) => API.put(`/draws/${drawId}/winners/${winnerId}/pay`);

// Subscription
export const createCheckout = (plan) => API.post('/subscription/create-checkout', { plan });
export const createPortalSession = () => API.post('/subscription/portal');
export const getSubscriptionStatus = () => API.get('/subscription/status');

// Admin
export const adminGetUsers = (params) => API.get('/admin/users', { params });
export const adminGetUser = (id) => API.get(`/admin/users/${id}`);
export const adminUpdateUser = (id, data) => API.put(`/admin/users/${id}`, data);
export const adminDeleteUser = (id) => API.delete(`/admin/users/${id}`);
export const getAnalytics = () => API.get('/admin/analytics');
export const getAllWinners = () => API.get('/admin/winners');

export default API;
