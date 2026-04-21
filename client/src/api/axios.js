import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

API.interceptors.request.use((config) => {
  // Support both the new civi_token key and legacy token key
  const token = localStorage.getItem('civi_token') || localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Only force-redirect if not in offline/demo mode
      const token = localStorage.getItem('civi_token') || '';
      if (!token.startsWith('demo_')) {
        localStorage.removeItem('civi_token');
        localStorage.removeItem('civi_user');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  getProfile: () => API.get('/auth/profile'),
  updateProfile: (data) => API.put('/auth/profile', data),
  forgotPassword: (data) => API.post('/auth/forgot-password', data),
  verifyOTP: (data) => API.post('/auth/verify-otp', data),
  verifyEmail: (data) => API.post('/auth/verify-email', data),
  getUsers: (params) => API.get('/auth/users', { params }),
};

// Resource APIs
export const resourceAPI = {
  getAll: (params) => API.get('/resources', { params }),
  getOne: (id) => API.get(`/resources/${id}`),
  getMine: () => API.get('/resources/my'),
  create: (data) => API.post('/resources', data),
  update: (id, data) => API.put(`/resources/${id}`, data),
  delete: (id) => API.delete(`/resources/${id}`),
};

// Request APIs
export const requestAPI = {
  getAll: (params) => API.get('/requests', { params }),
  getMine: () => API.get('/requests/my'),
  create: (data) => API.post('/requests', data),
  match: (id) => API.get(`/requests/${id}/match`),
  fulfill: (id, data) => API.put(`/requests/${id}/fulfill`, data),
};

// Donation APIs
export const donationAPI = {
  getAll: (params) => API.get('/donations', { params }),
  getMine: () => API.get('/donations/my'),
  create: (data) => API.post('/donations', data),
  updateStatus: (id, data) => API.put(`/donations/${id}/status`, data),
  getStats: () => API.get('/donations/stats'),
};

// Community APIs (Campaigns + Disasters)
export const communityAPI = {
  getCampaigns: (params) => API.get('/community/campaigns', { params }),
  createCampaign: (data) => API.post('/community/campaigns', data),
  joinCampaign: (id) => API.post(`/community/campaigns/${id}/join`),
  updateCampaign: (id, data) => API.put(`/community/campaigns/${id}`, data),
  getDisasters: (params) => API.get('/community/disasters', { params }),
  declareEmergency: (data) => API.post('/community/disasters', data),
  volunteerForDisaster: (id) => API.post(`/community/disasters/${id}/volunteer`),
};

// AI APIs
export const aiAPI = {
  chatbot: (message) => API.post('/ai/chatbot', { message }),
  forecast: (params) => API.get('/ai/forecast', { params }),
  route: (params) => API.get('/ai/route', { params }),
  hotspots: () => API.get('/ai/hotspots'),
  sdg: () => API.get('/ai/sdg'),
  fraud: (userId) => API.get(`/ai/fraud/${userId}`),
  seasonal: () => API.get('/ai/seasonal'),
};

// Admin APIs
export const adminAPI = {
  getStats: () => API.get('/admin/stats'),
  banUser: (id, data) => API.put(`/admin/ban/${id}`, data),
  unbanUser: (id) => API.put(`/admin/unban/${id}`),
  getAuditLogs: (params) => API.get('/admin/audit-logs', { params }),
  getFraudReports: (params) => API.get('/admin/fraud-reports', { params }),
  resolveFraud: (id, data) => API.put(`/admin/fraud-reports/${id}`, data),
  createFraudReport: (data) => API.post('/admin/fraud-reports', data),
  getBadges: () => API.get('/admin/badges'),
  getLeaderboard: (params) => API.get('/admin/leaderboard', { params }),
  getNotifications: () => API.get('/admin/notifications'),
  markRead: (id) => API.put(`/admin/notifications/${id}/read`),
};

// Activity API
export const activityAPI = {
  getAll: (params) => API.get('/activities', { params }),
};

export default API;
