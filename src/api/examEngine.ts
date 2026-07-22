import apiClient from './axios';
import { ExamDetails } from '../types/exam';

const MOCK_EXAM_DETAILS: ExamDetails = {
  id: 'e1',
  title: 'React Native Fundamentals Exam',
  duration: 60,
  totalMarks: 100,
  passingMarks: 60,
  status: 'active',
  date: new Date().toISOString(),
  description: 'Test your basic knowledge of React Native, hooks, and components.',
  questions: [
    {
      id: 'q1',
      text: 'Which hook is used for side effects in React?',
      marks: 25,
      options: [
        { id: 'o1', text: 'useState' },
        { id: 'o2', text: 'useEffect' },
        { id: 'o3', text: 'useMemo' },
        { id: 'o4', text: 'useContext' }
      ]
    },
    {
      id: 'q2',
      text: 'What is the purpose of React Native Navigation?',
      marks: 25,
      options: [
        { id: 'o1', text: 'To style components' },
        { id: 'o2', text: 'To handle HTTP requests' },
        { id: 'o3', text: 'To manage transitions between screens' },
        { id: 'o4', text: 'To manage state globally' }
      ]
    },
    {
      id: 'q3',
      text: 'Which of the following is true about Tailwind CSS in NativeWind?',
      marks: 25,
      options: [
        { id: 'o1', text: 'It uses standard CSS syntax' },
        { id: 'o2', text: 'It compiles to StyleSheet objects under the hood' },
        { id: 'o3', text: 'It does not support dark mode' },
        { id: 'o4', text: 'It is not compatible with Expo' }
      ]
    },
    {
      id: 'q4',
      text: 'How do you handle global state in this project?',
      marks: 25,
      options: [
        { id: 'o1', text: 'Context API only' },
        { id: 'o2', text: 'Redux Toolkit' },
        { id: 'o3', text: 'MobX' },
        { id: 'o4', text: 'Zustand' }
      ]
    }
  ]
};

export const getExamDetails = async (examId: string): Promise<ExamDetails> => {
  try {
    const response = await apiClient.get(`/student/exams/${examId}/details`);
    return response.data?.data || response.data;
  } catch (error: any) {
    console.log(`API /student/exams/${examId}/details failed, using mock data. Error:`, error.message);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Return mock data, overriding ID to match requested
    return {
      ...MOCK_EXAM_DETAILS,
      id: examId
    };
  }
};

export const submitExam = async (payload: { examId: string; answers: Record<string, string>; timeSpent?: number }) => {
  try {
    const response = await apiClient.post(`/student/exams/submit`, payload);
    return response.data?.data || response.data;
  } catch (error: any) {
    console.log(`API /student/exams/submit failed, simulating success. Error:`, error.message);
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { success: true, score: 75, message: "Exam submitted successfully (mock)" };
  }
};
