import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://api.gagellan.com';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const contactApi = {
  sendMessage: (data) => apiClient.post('/contact/send', data),
};

export const servicesApi = {
  getAll: () => apiClient.get('/services'),
  getById: (id) => apiClient.get(`/services/${id}`),
};

export const caseStudiesApi = {
  getAll: () => apiClient.get('/case-studies'),
  getById: (id) => apiClient.get(`/case-studies/${id}`),
};

export const jobsApi = {
  getAll: () => apiClient.get('/jobs'),
  apply: (jobId, data) => apiClient.post(`/jobs/${jobId}/apply`, data),
};

export default apiClient;
