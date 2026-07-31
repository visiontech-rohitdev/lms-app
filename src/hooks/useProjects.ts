import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchProjects, submitProject } from '../api/project';

export const useProjects = () => {
  return useQuery({
    queryKey: ['projects'],
    queryFn: fetchProjects,
  });
};

export const useSubmitProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, submissionUrl, studentComment }: { id: string; submissionUrl: string; studentComment?: string }) =>
      submitProject(id, submissionUrl, studentComment),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });
};
