import { STATUSES } from '../types/application'
import type { Application, Note, Status } from '../types/application'
import { apiClient } from './client'

type ApiStatus = Uppercase<Status> | 'WITHDRAWN'

interface ApplicationResponse {
  id: string
  company: string
  position: string
  url: string | null
  jobDescription: string | null
  status: ApiStatus
  appliedAt: string | null
  createdAt: string
  notes: NoteResponse[]
}

interface NoteResponse {
  id: string
  value: string
  createdAt: string
}

const toApiStatus = (status: Status) => status.toUpperCase() as Uppercase<Status>

function formatDate(value: string) {
  // A date without a time would be read as UTC and could show the day before.
  const date = new Date(value.includes('T') ? value : `${value}T00:00`)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

const toNote = (note: NoteResponse): Note => ({
  id: note.id,
  value: note.value,
  createdAt: note.createdAt,
})

// Returns null for withdrawn applications: the board has no column for them.
function toApplication(response: ApplicationResponse): Application | null {
  const status = STATUSES.find((s) => toApiStatus(s) === response.status)
  if (!status) return null
  const date = status === 'Wishlist' ? response.createdAt : (response.appliedAt ?? response.createdAt)
  return {
    id: response.id,
    company: response.company,
    position: response.position,
    url: response.url ?? undefined,
    description: response.jobDescription ?? undefined,
    date: formatDate(date),
    status,
    notes: response.notes?.map(toNote),
  }
}

export async function listApplications(): Promise<Application[]> {
  const { data } = await apiClient.get<ApplicationResponse[]>('/api/applications')
  return data.map(toApplication).filter((a) => a !== null)
}

export async function createApplication(input: {
  company: string
  position: string
  url: string
}): Promise<Application> {
  const { data } = await apiClient.post<ApplicationResponse>('/api/applications', {
    company: input.company,
    position: input.position,
    url: input.url || null,
  })
  return toApplication(data)!
}

export async function changeApplicationStatus(id: string, status: Status): Promise<Application> {
  const { data } = await apiClient.patch<ApplicationResponse>(`/api/applications/${id}/status`, {
    status: toApiStatus(status),
  })
  return toApplication(data)!
}

// Null for a withdrawn application, which the UI doesn't show.
export async function getApplication(id: string): Promise<Application | null> {
  const { data } = await apiClient.get<ApplicationResponse>(`/api/applications/${id}`)
  return toApplication(data)
}

export async function updateApplication(
  id: string,
  input: { company: string; position: string; url: string; description: string },
): Promise<Application> {
  const { data } = await apiClient.put<ApplicationResponse>(`/api/applications/${id}`, {
    company: input.company,
    position: input.position,
    url: input.url,
    jobDescription: input.description,
  })
  return toApplication(data)!
}

export async function deleteApplication(id: string): Promise<void> {
  await apiClient.delete(`/api/applications/${id}`)
}

// Returns all notes of the application, oldest first.
export async function addNote(id: string, value: string): Promise<Note[]> {
  const { data } = await apiClient.post<ApplicationResponse>(`/api/applications/${id}/notes`, { value })
  return data.notes.map(toNote)
}

export async function deleteNote(id: string, noteId: string): Promise<void> {
  await apiClient.delete(`/api/applications/${id}/notes/${noteId}`)
}
