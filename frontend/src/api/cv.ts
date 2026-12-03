import type { CvReview, StoredCv, UploadedCv } from '../types/cv'
import { apiClient } from './client'

export async function uploadCv(
  file: File,
  onProgress: (percent: number) => void,
): Promise<UploadedCv> {
  const form = new FormData()
  form.append('cv', file)
  const { data } = await apiClient.post<UploadedCv>('/api/cv/file/upload', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (e) => onProgress(Math.round((e.progress ?? 0) * 100)),
  })
  return data
}

export async function getCv(): Promise<StoredCv | null> {
  const response = await apiClient.get<StoredCv>('/api/cv/file')
  return response.status === 204 ? null : response.data
}

export async function deleteCv(): Promise<void> {
  await apiClient.delete('/api/cv/file')
}

export async function getCvReview(cvId: string): Promise<CvReview | null> {
  const response = await apiClient.get<CvReview>(`/api/cv/${cvId}/analysis`)
  return response.status === 204 ? null : response.data
}

export async function analyseCv(cvId: string): Promise<CvReview> {
  const { data } = await apiClient.post<CvReview>(`/api/cv/${cvId}/analysis`)
  return data
}
