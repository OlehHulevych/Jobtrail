export type CvStatus = 'empty' | 'uploading' | 'ready' | 'analysing' | 'error' | 'done'

export interface CvFile {
  name: string
  meta: string
}
