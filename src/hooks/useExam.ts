import { useQuery } from '@tanstack/react-query';
import { getExams } from '../api/exam';

export const useExams = (status: string = 'all') => {
  return useQuery({
    queryKey: ['exams', status],
    queryFn: () => getExams(status),
    staleTime: 5 * 60 * 1000, // 5 minutes cache
  });
};
