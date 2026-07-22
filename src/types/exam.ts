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

export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  text: string;
  marks: number;
  options: Option[];
}

export interface ExamDetails extends Exam {
  questions: Question[];
}

export interface ExamSubmissionPayload {
  examId: string;
  answers: Record<string, string>;
  timeSpent?: number;
}

export interface ExamSubmissionResponse {
  success: boolean;
  score?: number;
  message?: string;
}
