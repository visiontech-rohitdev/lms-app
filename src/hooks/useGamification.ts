import { useQuery } from '@tanstack/react-query';
import { getWallet, getWalletHistory } from '../api/gamification';
import { VCoinWallet, VCoinTransaction } from '../types';

export const useVCoinWallet = () => {
  return useQuery<VCoinWallet, Error>({
    queryKey: ['gamification', 'wallet'],
    queryFn: getWallet,
    staleTime: 5 * 60 * 1000,
  });
};

export const useVCoinHistory = () => {
  return useQuery<VCoinTransaction[], Error>({
    queryKey: ['gamification', 'history'],
    queryFn: getWalletHistory,
    staleTime: 5 * 60 * 1000,
  });
};
