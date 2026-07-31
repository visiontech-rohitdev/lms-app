import axiosInstance from './axios';
import { ProjectsResponse, SubmitProjectResponse } from '../types/project';

export const fetchProjects = async (): Promise<ProjectsResponse> => {
  const response = await axiosInstance.get('/student/projects');
  return response.data;
};

export const submitProject = async (id: string, submissionUrl: string, studentComment?: string): Promise<SubmitProjectResponse> => {
  const response = await axiosInstance.post(`/student/projects/${id}/submit`, {
    submissionUrl,
    studentComment,
  });
  return response.data;
};
