import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getStudentInformation, getMyEnrollments, updateProfile, getCertificates } from '../api/student';
import { StudentInformation, DashboardCourse, Certificate } from '../types';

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

export const useCertificates = () => {
  return useQuery<Certificate[], Error>({
    queryKey: ['certificates'],
    queryFn: getCertificates,
  });
};
