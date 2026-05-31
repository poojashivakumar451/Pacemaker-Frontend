import apiClient from '@/lib/apiClient';

export interface Exam {
  id: number;
  title: string;
  subject: string;
  duration: number;
  totalQuestions: number;
}

export const examService = {
  async getAllExams(): Promise<Exam[]> {
    const { data } = await apiClient.get<Exam[]>('/exams');
    return data;
  },

  async getExamById(id: number): Promise<Exam> {
    const { data } = await apiClient.get<Exam>(`/exams/${id}`);
    return data;
  }
};
