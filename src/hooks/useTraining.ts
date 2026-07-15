import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getUnifiedStructure, getTrainingProgress, markTopicComplete } from '../api/training';

export const useUnifiedStructure = (programId: string) => {
  return useQuery({
    queryKey: ['unifiedStructure', programId],
    queryFn: () => getUnifiedStructure(programId),
    enabled: !!programId,
  });
};

export const useTrainingProgress = (programId: string) => {
  return useQuery({
    queryKey: ['trainingProgress', programId],
    queryFn: () => getTrainingProgress(programId),
    enabled: !!programId,
  });
};

export const useMarkTopicComplete = (programId: string) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ chapterId, topicId }: { chapterId: string, topicId: string }) => 
      markTopicComplete(programId, chapterId, topicId),
    onSuccess: () => {
      // Invalidate both progress and structure queries to reflect completion
      queryClient.invalidateQueries({ queryKey: ['trainingProgress', programId] });
      queryClient.invalidateQueries({ queryKey: ['unifiedStructure', programId] });
    },
  });
};
