export interface Project {
  _id: string;
  title: string;
  description: string;
  programId: string;
  type: 'mini' | 'major';
  instructionUrl: string;
  deadline?: string;
  isLocked: boolean;
  passingScore: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectSubmission {
  _id: string;
  projectId: string;
  studentId: string;
  submissionUrl: string;
  studentComment?: string;
  status: 'submitted' | 'graded';
  marks?: number;
  feedback?: string;
  submittedAt: string;
  gradedAt?: string;
  gradedBy?: string;
  evaluationStatus: 'pending' | 'passed' | 'failed';
  attempts: number;
}

export interface StudentProject extends Project {
  submission?: ProjectSubmission;
}

export interface ProjectsResponse {
  success: boolean;
  data: StudentProject[];
}

export interface SubmitProjectResponse {
  success: boolean;
  data: ProjectSubmission;
}
