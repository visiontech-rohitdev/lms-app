import axios from 'axios';
import { Platform } from 'react-native';
import { storage } from '../store/mmkv';
import { store } from '../store/store';
import { logout } from '../store/slices/authSlice';

// Configure base URL here. For local development you might use your IP address for physical devices
// or localhost / 10.0.2.2 for emulators.
export const API_URL = Platform.OS === 'android' 
  ? 'http://10.0.2.2:3005/api' 
  : 'http://localhost:3005/api';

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
    if (error.response && error.response.status === 401) {
      store.dispatch(logout());
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
