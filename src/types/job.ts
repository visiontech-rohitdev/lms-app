export interface IJob {
  _id: string;
  title: string;
  company: string;
  companyLogo?: string;
  location: string;
  type: string;
  experience?: string;
  ctc?: string;
  deadline?: string;
  eligibility?: string;
  skills?: string[];
  description?: string;
  link?: string;
  status: 'Active' | 'Closed';
  isWalkIn?: boolean;
  createdAt: string;
}

export interface JobsResponse {
  success: boolean;
  data: IJob[];
}

export interface JobDetailResponse {
  success: boolean;
  data: IJob;
}

export interface ApplyJobResponse {
  success: boolean;
  message: string;
}
