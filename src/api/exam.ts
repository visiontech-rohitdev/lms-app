import apiClient from './axios';
import { ExamListResponse } from '../types/exam';

const MOCK_EXAMS: ExamListResponse = {
  total: 4,
  exams: [
    {
      id: 'e1',
      title: 'React Native Fundamentals Exam',
      duration: 60,
      totalMarks: 100,
      passingMarks: 60,
      status: 'active',
      date: new Date().toISOString(),
      description: 'Test your basic knowledge of React Native, hooks, and components.',
    },
    {
      id: 'e2',
      title: 'Advanced State Management',
      duration: 45,
      totalMarks: 50,
      passingMarks: 35,
      status: 'pending',
      date: new Date(Date.now() + 86400000 * 2).toISOString(), // 2 days from now
      description: 'Comprehensive test on Redux Toolkit and React Query.',
    },
    {
      id: 'e3',
      title: 'UI/UX Design Principles',
      duration: 30,
      totalMarks: 50,
      passingMarks: 25,
      status: 'completed',
      date: new Date(Date.now() - 86400000 * 5).toISOString(), // 5 days ago
      description: 'Evaluation of styling and NativeWind implementation.',
    },
    {
      id: 'e4',
      title: 'Backend Integration Mock',
      duration: 90,
      totalMarks: 100,
      passingMarks: 70,
      status: 'missed',
      date: new Date(Date.now() - 86400000 * 10).toISOString(),
      description: 'Testing API integration and error handling.',
    }
  ]
};

export const getExams = async (status?: string): Promise<ExamListResponse> => {
  try {
    const params = status && status !== 'all' ? { status } : {};
    const response = await apiClient.get('/student/exams', { params });
    return response.data?.data || response.data;
  } catch (error: any) {
    console.log('API /student/exams failed, using mock data. Error:', error.message);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Filter mock data based on status
    if (status && status !== 'all') {
      const filteredExams = MOCK_EXAMS.exams.filter(e => e.status === status);
      return { exams: filteredExams, total: filteredExams.length };
    }
    
    return MOCK_EXAMS;
  }
};
