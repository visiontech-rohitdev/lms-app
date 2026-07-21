export type ExamStatus = 'pending' | 'active' | 'completed' | 'missed';

export interface Exam {
  id: string;
  title: string;
  duration: number; // in minutes
  totalMarks: number;
  status: ExamStatus;
  date: string; // ISO date string
  description?: string;
  passingMarks?: number;
}

export interface ExamListResponse {
  exams: Exam[];
  total: number;
}
