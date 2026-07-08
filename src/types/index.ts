export interface User {
  id: string;
  email: string;
  role: 'STUDENT' | 'ADMIN' | 'INSTRUCTOR';
  createdAt: string;
}

export interface StudentInformation {
  userId: string;
  name: string;
  phone: string;
  address: string;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
}

export interface Enrollment {
  id: string;
  studentId: string;
  programId: string;
  status: 'ACTIVE' | 'COMPLETED' | 'DROPPED';
}

export interface TrainingProgress {
  enrollmentId: string;
  moduleProgress: Record<string, number>;
  overallProgress: number;
}

export interface Exam {
  id: string;
  title: string;
  duration: number; // in minutes
  totalMarks: number;
}

export interface VCoinWallet {
  userId: string;
  balance: number;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  description: string;
  salary: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface ApiError {
  message: string;
  status: number;
}
