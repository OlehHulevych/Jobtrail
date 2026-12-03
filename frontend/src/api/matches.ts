import { apiClient } from './client'

export interface CvMatch {
  matchScore: number
  matchedSkills: string[] | null
  missingSkills: string[] | null
  suggestions: string[] | null
}

export async function getMatch(applicationId: string, cvId: string): Promise<CvMatch | null> {
  const response = await apiClient.get<CvMatch>('/api/cv/analysis', {
    params: { applicationId, cvId },
  })
  return response.status === 204 ? null : response.data
}

export async function analyseMatch(applicationId: string, cvId: string): Promise<CvMatch> {
  const { data } = await apiClient.post<CvMatch>('/api/cv/analysis', { applicationId, cvId })
  return data
}
