import axiosInstance from './axios';
import { User, AuthResponse } from '../types';

export const fetchSession = async (): Promise<{ user: User }> => {
  const response = await axiosInstance.get('/auth/session');
  return response.data;
};

export const login = async (data: any): Promise<AuthResponse> => {
  const response = await axiosInstance.post('/login', data);
  return response.data;
};
 
export const sendOtp = async (data: { email: string }): Promise<{ message: string }> => {
  const response = await axiosInstance.post('/user/send-otp', data);
  return response.data;
};

export const resetPassword = async (data: { email: string; otp: string; newPassword: string }): Promise<{ message: string }> => {
  const response = await axiosInstance.post('/user/change-password', data);
  return response.data;
};

export const loginWithGoogle = async (data: { idToken: string }): Promise<AuthResponse> => {
  const response = await axiosInstance.post('/auth/login/google', data);
  return response.data;
};

export const loginWithMobile = async (data: { mobile: string; password: string }): Promise<AuthResponse> => {
  const response = await axiosInstance.post('/auth/login/mobile', data);
  return response.data;
};

export const logoutApi = async (): Promise<{ message: string }> => {
  const response = await axiosInstance.post('/auth/logout');
  return response.data;
};
