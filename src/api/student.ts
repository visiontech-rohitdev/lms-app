import apiClient from './axios';
import { StudentInformation, DashboardCourse, Certificate } from '../types';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { storage } from '../store/mmkv';
import { API_URL } from './axios';

const GENDER_MAP: Record<number, 'MALE' | 'FEMALE' | 'OTHER'> = {
  1: 'MALE',
  2: 'FEMALE',
  3: 'OTHER'
};

const GENDER_REVERSE_MAP: Record<string, number> = {
  'MALE': 1,
  'FEMALE': 2,
  'OTHER': 3
};

export const getStudentInformation = async (): Promise<StudentInformation> => {
  try {
    const response = await apiClient.get('/student-information/me');
    const data = response.data?.data || response.data;
    
    if (!data) return {} as StudentInformation;

    const user = data.userId || {};

    return {
      ...data,
      name: user.fullName || (user.firstName ? `${user.firstName} ${user.lastName || ''}`.trim() : data.name),
      phone: user.mobile?.toString() || data.phone,
      address: user.address || data.address,
      gender: user.gender ? GENDER_MAP[user.gender] : undefined,
      skills: Array.isArray(data.skills) 
        ? data.skills.map((s: any) => typeof s === 'string' ? s : s.name) 
        : [],
      education: Array.isArray(data.education)
        ? data.education.map((e: any) => ({
            degree: e.degree || 'Degree',
            institution: e.institution || 'Institution',
            year: e.endDate ? new Date(e.endDate).getFullYear().toString() : 'Present'
          }))
        : []
    };
  } catch (error) {
    console.error('Error fetching student information:', error);
    return {} as StudentInformation;
  }
};

export const getMyEnrollments = async (): Promise<DashboardCourse[]> => {
  const response = await apiClient.get('/student/my-enrollments');
  const enrollmentData = response.data?.data;
  
  if (!enrollmentData) return [];

  const courses: DashboardCourse[] = [];

  // Add current program if exists
  if (enrollmentData.currentProgram && enrollmentData.currentProgram.programId) {
    const p = enrollmentData.currentProgram;
    courses.push({
      id: p.programId._id || p.programId,
      title: p.programId.title || 'Unknown Course',
      progress: p.progress || 0,
      totalModules: p.totalModules || 10, // Default if not provided
      completedModules: p.completedTopics?.length || 0,
    });
  }

  // Add other programs
  if (enrollmentData.programs && Array.isArray(enrollmentData.programs)) {
    enrollmentData.programs.forEach((p: any) => {
      if (p.programId) {
        courses.push({
          id: p.programId._id || p.programId,
          title: p.programId.title || 'Unknown Course',
          progress: p.progress || 0,
          totalModules: p.totalModules || 10,
          completedModules: p.completedTopics?.length || 0,
        });
      }
    });
  }

  return courses;
};

export const updateProfile = async (data: Partial<StudentInformation>): Promise<StudentInformation> => {
  const payload: any = { ...data };
  
  // Map gender to number for backend
  if (payload.gender && GENDER_REVERSE_MAP[payload.gender]) {
    payload.gender = GENDER_REVERSE_MAP[payload.gender];
  }
  
  // Map phone back to mobile if provided
  if (payload.phone) {
    payload.mobile = parseInt(payload.phone.replace(/\D/g, ''), 10);
    delete payload.phone; // Do not send phone, backend expects mobile
  }

  // Map skills from string[] to object[] for backend schema
  if (payload.skills && Array.isArray(payload.skills)) {
    payload.skills = payload.skills.map((skillName: string) => ({
      name: skillName,
      level: 'Intermediate' // Default level since frontend only handles names
    }));
  }
  
  // Clean up frontend specific fields
  delete payload.name;
  
  const response = await apiClient.put('/user/profile', payload);
  return response.data;
};

export const getCertificates = async (): Promise<Certificate[]> => {
  try {
    const response = await apiClient.get('/student/certificates');
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching certificates:', error);
    return [];
  }
};

export const downloadAndShareCertificate = async (id: string, fileName: string): Promise<boolean> => {
  try {
    const token = storage.getString('auth_token');
    const downloadResumable = FileSystem.createDownloadResumable(
      `${API_URL}/student/certificate/${id}/download`,
      FileSystem.documentDirectory + fileName,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
    
    const result = await downloadResumable.downloadAsync();
    if (result?.uri) {
      await Sharing.shareAsync(result.uri);
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error downloading certificate:', error);
    return false;
  }
};
