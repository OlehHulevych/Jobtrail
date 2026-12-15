import { apiClient } from './client'

export interface InterviewQuestion {
  category: 'TECHNICAL' | 'EXPERIENCE' | 'GENERAL'
  question: string
}

export async function generateInterviewQuestions(applicationId: string): Promise<InterviewQuestion[]> {
  const { data } = await apiClient.post<{ questions: InterviewQuestion[] }>(
    `/api/applications/${applicationId}/interview-questions`,
  )
  return data.questions
}
