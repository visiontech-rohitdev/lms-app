import api from './index';
import { VCoinWallet, VCoinTransaction } from '../types';

export const getWallet = async (): Promise<VCoinWallet> => {
  const response = await api.get('/student/gamification/wallet');
  return response.data.data;
};

export const getWalletHistory = async (): Promise<VCoinTransaction[]> => {
  const response = await api.get('/student/gamification/history');
  return response.data.data;
};
