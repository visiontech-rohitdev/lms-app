import axios from 'axios';
import { storage } from '../store/mmkv'; // We will create this mmkv wrapper next

// Configure base URL here. For local development you might use your IP address for physical devices
// or localhost / 10.0.2.2 for emulators.
export const API_URL = 'http://localhost:3000/api';

const axiosInstance = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach Bearer token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = storage.getString('auth_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
 
// Response interceptor to handle global errors like 401
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // We can dispatch a logout action here via a global store mechanism
    // if error.response.status === 401
    return Promise.reject(error);
  }
);

export default axiosInstance;
