import axiosInstance from './axios';
import { JobsResponse, JobDetailResponse, ApplyJobResponse } from '../types/job';

export const fetchJobs = async (): Promise<JobsResponse> => {
  const response = await axiosInstance.get('/student/jobs');
  return response.data;
};

export const fetchJobById = async (id: string): Promise<JobDetailResponse> => {
  const response = await axiosInstance.get(`/student/jobs/${id}`);
  return response.data;
};

export const applyForJob = async (jobId: string): Promise<ApplyJobResponse> => {
  const response = await axiosInstance.post('/student/jobs/apply', { jobId });
  return response.data;
};
