import { useState } from 'react'
import { addNote, deleteNote } from '../../api/applications'
import { errorMessage } from '../../api/errors'
import type { Note } from '../../types/application'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

const inputBase =
  'min-h-10 w-full rounded-sm border border-border-strong bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-subtle hover:border-ink-muted focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,99,235,0.25)] focus:outline-none max-md:min-h-11'

const panel = 'flex flex-col gap-4 rounded-md border border-border bg-surface p-6'

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

interface NotesPanelProps {
  applicationId: string
  initialNotes: Note[]
}

export default function NotesPanel({ applicationId, initialNotes }: NotesPanelProps) {
  const [notes, setNotes] = useState(initialNotes)
  const [value, setValue] = useState('')
  const [adding, setAdding] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [error, setError] = useState('')

  async function handleAdd() {
    if (!value.trim() || adding) return
    setAdding(true)
    setError('')
    try {
      setNotes(await addNote(applicationId, value))
      setValue('')
    } catch (e) {
      setError(errorMessage(e, "We couldn't add the note. Please try again."))
    } finally {
      setAdding(false)
    }
  }

  async function handleDelete(noteId: string) {
    if (deletingId) return
    setDeletingId(noteId)
    setError('')
    try {
      await deleteNote(applicationId, noteId)
      setNotes((current) => current.filter((n) => n.id !== noteId))
    } catch (e) {
      setError(errorMessage(e, "We couldn't delete the note. Please try again."))
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <section aria-labelledby="h-notes" className={panel}>
      <h2 id="h-notes" className="text-base font-semibold">
        <label htmlFor="d-notes">Notes</label>
      </h2>

      {notes.length > 0 && (
        <ul className="flex flex-col gap-3">
          {notes.map((note) => (
            <li
              key={note.id}
              className="flex items-start justify-between gap-4 rounded-sm border border-border bg-bg p-3"
            >
              <div className="flex min-w-0 flex-col gap-1">
                <p className="text-sm leading-[22px] break-words whitespace-pre-wrap">{note.value}</p>
                <p className="text-xs text-ink-muted">{formatDate(note.createdAt)}</p>
              </div>
              <button
                type="button"
                disabled={deletingId !== null}
                onClick={() => handleDelete(note.id)}
                className={`inline-flex min-h-8 shrink-0 items-center justify-center rounded-sm px-3 text-[13px] font-medium text-danger-text hover:bg-danger-subtle disabled:cursor-not-allowed disabled:text-ink-subtle max-md:min-h-11 ${focusRing}`}
              >
                {deletingId === note.id ? 'Deleting…' : 'Delete'}
              </button>
            </li>
          ))}
        </ul>
      )}

      <textarea
        id="d-notes"
        rows={3}
        placeholder="Contacts, salary range, follow-up dates…"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className={`${inputBase} resize-y leading-[22px]`}
      />

      {error && (
        <div role="alert" className="rounded-sm bg-danger-subtle p-3 text-sm text-danger-text">
          {error}
        </div>
      )}

      <div>
        <button
          type="button"
          disabled={!value.trim() || adding}
          onClick={handleAdd}
          className={`inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-sm border border-border-control bg-surface px-4 text-sm font-medium text-ink transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:bg-muted disabled:text-ink-subtle max-md:min-h-11 ${focusRing}`}
        >
          {adding ? 'Adding…' : 'Add note'}
        </button>
      </div>
    </section>
  )
}
