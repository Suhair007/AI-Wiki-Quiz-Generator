import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
  timeout: 120000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('Response error:', error);
    
    if (error.response) {
      const message = error.response.data?.detail || error.response.data?.error || 'An error occurred';
      throw new Error(message);
    } else if (error.request) {
      throw new Error('Unable to connect to the server. Please check if the backend is running.');
    } else {
      throw new Error(error.message || 'An unexpected error occurred');
    }
  }
);

export const apiService = {
  async generateQuiz(url) {
    try {
      const response = await api.post('/generate_quiz', { url });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to generate quiz: ${error.message}`);
    }
  },

  async getHistory() {
    try {
      const response = await api.get('/history');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch quiz history: ${error.message}`);
    }
  },

  async getQuizById(id) {
    try {
      const response = await api.get(`/quiz/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch quiz: ${error.message}`);
    }
  },

  async healthCheck() {
    try {
      const response = await api.get('/health');
      return response.data;
    } catch (error) {
      throw new Error(`Health check failed: ${error.message}`);
    }
  }
};

export default api;
