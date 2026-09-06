import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('gateToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  res => res,
  err => {
    console.error('API Error:', err.response?.data || err.message);
    if (err.response?.status === 401) {
      localStorage.removeItem('gateToken');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export const authApi = {
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

export const dashboardApi = {
  get: () => api.get('/dashboard'),
};

export const subjectsApi = {
  getAll: () => api.get('/subjects'),
  create: (data) => api.post('/subjects', data),
  addTopic: (subjectId, data) => api.post(`/subjects/${subjectId}/topics`, data),
  updateTopic: (id, data) => api.put(`/subjects/topics/${id}`, data),
  deleteTopic: (id) => api.delete(`/subjects/topics/${id}`),
};

export const studyApi = {
  getAll: (params) => api.get('/study', { params }),
  create: (data) => api.post('/study', data),
  update: (id, data) => api.put(`/study/${id}`, data),
  delete: (id) => api.delete(`/study/${id}`),
};

export const revisionApi = {
  getToday: () => api.get('/revision/today'),
  getUpcoming: () => api.get('/revision/upcoming'),
  getAll: () => api.get('/revision/all'),
  getWeak: () => api.get('/revision/weak'),
  markRevised: (topicId, data) => api.post(`/revision/${topicId}`, data),
};

export const pyqApi = {
  getAll: (params) => api.get('/pyq', { params }),
  create: (data) => api.post('/pyq', data),
  update: (id, data) => api.put(`/pyq/${id}`, data),
  delete: (id) => api.delete(`/pyq/${id}`),
};

export const mockApi = {
  getAll: () => api.get('/mock'),
  create: (data) => api.post('/mock', data),
  update: (id, data) => api.put(`/mock/${id}`, data),
  delete: (id) => api.delete(`/mock/${id}`),
};

export const companyApi = {
  getAll: (params) => api.get('/company', { params }),
  create: (data) => api.post('/company', data),
  update: (id, data) => api.put(`/company/${id}`, data),
  delete: (id) => api.delete(`/company/${id}`),
};

export const settingsApi = {
  get: () => api.get('/settings'),
  update: (data) => api.put('/settings', data)
};

export const tasksApi = {
  getAll: () => api.get('/tasks'),
  create: (data) => api.post('/tasks', data),
  update: (id, data) => api.put(`/tasks/${id}`, data),
  delete: (id) => api.delete(`/tasks/${id}`),
};

export default api;
