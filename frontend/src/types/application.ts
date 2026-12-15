export const STATUSES = ['Wishlist', 'Applied', 'Interview', 'Offer', 'Rejected'] as const

export type Status = (typeof STATUSES)[number]

export interface Note {
  id: string
  value: string
  createdAt: string
}

export interface Application {
  id: string
  company: string
  position: string
  url?: string
  description?: string
  notes?: Note[]
  date: string
  status: Status
}
