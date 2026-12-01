export const STATUSES = ['Wishlist', 'Applied', 'Interview', 'Offer', 'Rejected'] as const

export type Status = (typeof STATUSES)[number]

export interface Application {
  id: number
  company: string
  position: string
  url?: string
  date: string
  status: Status
}
