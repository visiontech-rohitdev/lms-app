import apiClient from './axios';
import { UnifiedStructure, TrainingProgress } from '../types';

export const getUnifiedStructure = async (programId: string): Promise<UnifiedStructure> => {
  const response = await apiClient.get(`/student/training/${programId}/unified`);
  return response.data?.data || response.data;
};

export const getTrainingProgress = async (programId: string): Promise<TrainingProgress> => {
  const response = await apiClient.get(`/student/training/${programId}/progress`);
  return response.data?.data || response.data;
};

export const markTopicComplete = async (programId: string, chapterId: string, topicId: string): Promise<any> => {
  const response = await apiClient.post(`/student/training/${programId}/chapters/${chapterId}/topics/${topicId}/complete`);
  return response.data;
};
