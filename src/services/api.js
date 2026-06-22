import axios from 'axios';

const API_BASE_URL = 'https://ct-trial-api.herokuapp.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

// Add interceptors for logging
api.interceptors.request.use(config => {
  console.log('Requesting:', config.url);
  return config;
});

api.interceptors.response.use(response => {
  console.log('Response:', response.status, response.config.url);
  return response;
}, error => {
  console.error('API Error:', {
    code: error.code,
    message: error.message,
    url: error.config?.url,
    status: error.response?.status
  });
  return Promise.reject(error);
});

export const PatientService = {
  async getJessicaTaylor() {
    try {
      const response = await api.get('/patients');
      const jessica = response.data.find(
        p => p.firstName === 'Jessica' && p.lastName === 'Taylor'
      );
      if (!jessica) throw new Error('Patient not found in response');
      return jessica;
    } catch (error) {
      console.error('API Failure:', error);
      throw new Error(`Failed to load patient data: ${error.message}`);
    }
  }
};