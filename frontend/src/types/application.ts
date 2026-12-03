export const STATUSES = ['Wishlist', 'Applied', 'Interview', 'Offer', 'Rejected'] as const

export type Status = (typeof STATUSES)[number]

export interface Application {
  id: string
  company: string
  position: string
  url?: string
  description?: string
  notes?: string
  date: string
  status: Status
}
