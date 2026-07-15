import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getStudentInformation, getMyEnrollments, updateProfile } from '../api/student';
import { StudentInformation, DashboardCourse } from '../types';

export const useStudentInformation = () => {
  return useQuery<StudentInformation, Error>({
    queryKey: ['studentInformation'],
    queryFn: getStudentInformation,
  });
};

export const useMyEnrollments = () => {
  return useQuery<DashboardCourse[], Error>({
    queryKey: ['myEnrollments'],
    queryFn: getMyEnrollments,
  });
};

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<StudentInformation>) => updateProfile(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['studentInformation'] });
    },
  });
};
