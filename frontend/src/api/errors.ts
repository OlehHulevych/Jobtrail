import { isAxiosError } from 'axios'

// The backend sends its error messages as plain text.
export function errorMessage(error: unknown, fallback: string) {
  const data = isAxiosError(error) ? error.response?.data : null
  return typeof data === 'string' && data ? data : fallback
}
