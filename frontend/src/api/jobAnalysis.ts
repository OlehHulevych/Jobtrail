import { apiClient } from './client'

export interface JobAnalysis {
  summary: string
  seniority: 'JUNIOR' | 'MID' | 'SENIOR' | 'LEAD' | null
  requiredSkills: string[] | null
  niceToHaveSkills: string[] | null
  responsibilities: string[] | null
  redFlags: string[] | null
}

export async function analyseJob(applicationId: string): Promise<JobAnalysis> {
  const { data } = await apiClient.post<JobAnalysis>(`/api/applications/${applicationId}/analysis`)
  return data
}
