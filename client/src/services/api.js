const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const request = async (path, options = {}) => {
  const token = localStorage.getItem('token');
  const headers = {
    ...(options.headers || {}),
  };

  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = headers['Content-Type'] || 'application/json';
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || 'Request failed');
  }

  return data;
};

const api = {
  signup: async (payload) => request('/auth/signup', {
    method: 'POST',
    body: JSON.stringify(payload),
  }),

  login: async (payload) => request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  }),

  getMe: async () => request('/auth/me'),

  uploadResume: async (file) => {
    const formData = new FormData();
    formData.append('resume', file);
    return request('/resume/upload', {
      method: 'POST',
      body: formData,
    });
  },

  getResume: async (resumeId) => request(`/resume/${resumeId}`),
  getUserResumes: async () => request('/resume'),
  deleteResume: async (resumeId) => request(`/resume/${resumeId}`, { method: 'DELETE' }),

  analyzeResume: async (resumeId) => request('/analysis/analyze', {
    method: 'POST',
    body: JSON.stringify({ resumeId }),
  }),

  improveResume: async (resumeId) => request('/analysis/improve', {
    method: 'POST',
    body: JSON.stringify({ resumeId }),
  }),

  skillGap: async (resumeId, jobId) => request('/analysis/skill-gap', {
    method: 'POST',
    body: JSON.stringify({ resumeId, jobId }),
  }),

  getAllJobs: async (params = {}) => {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value) searchParams.set(key, value);
    });
    const query = searchParams.toString();
    return request(`/jobs${query ? `?${query}` : ''}`);
  },

  matchJobs: async (skills) => request('/jobs/match', {
    method: 'POST',
    body: JSON.stringify({ skills }),
  }),

  getJobById: async (jobId) => request(`/jobs/${jobId}`),
  healthCheck: async () => request('/health'),
};

export default api;
