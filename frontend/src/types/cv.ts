export type CvStatus = 'loading' | 'empty' | 'uploading' | 'ready' | 'analysing' | 'error' | 'done'

export interface CvFile {
  id: string
  name: string
  meta: string
}

export interface UploadedCv {
  id: string
  originalName: string
  contentType: string
  extractionStatus: 'PENDING' | 'DONE' | 'FAILED'
}

export interface StoredCv extends UploadedCv {
  createdAt: string
}

export interface CvReview {
  summary: string | null
  skills: string[]
  experience: {
    role: string | null
    company: string | null
    years: string | null
    note: string | null
  }[]
  strengths: string[]
  gaps: string[]
}
