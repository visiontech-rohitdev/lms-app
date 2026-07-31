export interface User {
  id: string;
  email: string;
  role: 'STUDENT' | 'ADMIN' | 'INSTRUCTOR';
  createdAt: string;
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
}

export interface StudentInformation {
  userId: string;
  name: string;
  phone: string;
  address: string;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  education?: Education[];
  skills?: string[];
}

export interface Enrollment {
  id: string;
  studentId: string;
  programId: string;
  status: 'ACTIVE' | 'COMPLETED' | 'DROPPED';
}

export interface DashboardCourse {
  id: string;
  title: string;
  progress: number;
  totalModules: number;
  completedModules: number;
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

export interface VCoinTransaction {
  _id: string;
  walletId: string;
  studentId: string;
  amount: number;
  type: 'CREDIT' | 'DEBIT';
  source: string;
  referenceId?: string;
  description: string;
  createdAt: string;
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

export interface Certificate {
  _id: string;
  certificateId: string;
  certificateType: string;
  metadata?: {
    programTitle?: string;
    fullName?: string;
    companyName?: string;
    startDate?: string;
    endDate?: string;
  };
  createdAt: string;
  status: 'ACTIVE' | 'REVOKED';
}

export interface ApiError {
  message: string;
  status: number;
}

export interface UnifiedTopic {
  _id: string;
  id?: string;
  title: string;
  contentType: 'VIDEO' | 'PDF' | 'EXAM' | 'TEXT' | 'DOCUMENT' | string;
  description?: string;
  duration?: number;
  url?: string;
  completed?: boolean;
}

export interface UnifiedChapter {
  _id: string;
  id?: string;
  title: string;
  description?: string;
  order: number;
  topics: UnifiedTopic[];
  completed?: boolean;
}

export interface UnifiedStructure {
  _id?: string;
  id?: string;
  title: string;
  description?: string;
  chapters: UnifiedChapter[];
}

export * from './project';
