import { useEffect } from 'react'

interface DeleteApplicationDialogProps {
  company: string
  position: string
  error: string
  onCancel: () => void
  onConfirm: () => void
}

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

export default function DeleteApplicationDialog({
  company,
  position,
  error,
  onCancel,
  onConfirm,
}: DeleteApplicationDialogProps) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onCancel()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onCancel])

  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center bg-scrim p-4">
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="del-title"
        aria-describedby="del-desc"
        className="flex w-full max-w-110 flex-col gap-6 rounded-md border border-border bg-surface p-6 shadow-overlay"
      >
        <div className="flex flex-col gap-2">
          <h2 id="del-title" className="text-lg font-semibold">
            Delete this application?
          </h2>
          <p id="del-desc" className="text-sm text-ink-muted">
            {company} · {position}, its notes and AI results will be removed. This can't be undone.
          </p>
          {error && (
            <p role="alert" className="text-sm text-danger-text">
              {error}
            </p>
          )}
        </div>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            autoFocus
            onClick={onCancel}
            className={`inline-flex min-h-10 items-center justify-center rounded-sm px-4 text-sm font-medium text-ink-muted hover:bg-muted hover:text-ink max-md:min-h-11 ${focusRing}`}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`inline-flex min-h-10 items-center justify-center rounded-sm bg-danger px-4 text-sm font-medium text-on-accent transition-colors hover:bg-danger-hover max-md:min-h-11 ${focusRing}`}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}
