import { useState } from 'react'
import type { ChangeEvent, DragEvent } from 'react'

interface CvDropZoneProps {
  error: string
  onFile: (file: File) => void
  onPaste: (text: string) => void
}

const MIN_PASTE = 200

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

const buttonBase = `inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-sm border px-4 text-sm font-medium transition-colors max-md:min-h-11 ${focusRing}`

export default function CvDropZone({ error, onFile, onPaste }: CvDropZoneProps) {
  const [over, setOver] = useState(false)
  const [pasteOpen, setPasteOpen] = useState(false)
  const [text, setText] = useState('')
  const [pasteError, setPasteError] = useState('')

  const length = text.trim().length

  function handleInput(e: ChangeEvent<HTMLInputElement>) {
    const picked = e.target.files?.[0]
    e.target.value = ''
    if (picked) onFile(picked)
  }

  function handleDrop(e: DragEvent) {
    e.preventDefault()
    setOver(false)
    const dropped = e.dataTransfer.files[0]
    if (dropped) onFile(dropped)
  }

  function handleUseText() {
    if (length < MIN_PASTE) {
      setPasteError(
        length
          ? `That looks too short for a CV. Paste the full text (at least ${MIN_PASTE} characters).`
          : 'Paste your CV text first.',
      )
      return
    }
    onPaste(text.trim())
  }

  return (
    <section
      aria-label="Add your CV"
      className="flex flex-col gap-5 rounded-md border border-border bg-surface p-6"
    >
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setOver(true)
        }}
        onDragLeave={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(false)
        }}
        onDrop={handleDrop}
        className={`flex flex-col items-center justify-center gap-3 rounded-md border border-dashed px-4 py-6 text-center transition-colors ${
          over ? 'border-accent bg-accent-subtle' : 'border-border-strong'
        }`}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="text-ink-muted"
        >
          <path d="M12 16V4M7 9l5-5 5 5" />
          <path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
        </svg>
        <div className="flex flex-col gap-1">
          <p className="text-base font-semibold">No CV yet</p>
          <p className="text-sm text-ink-muted">
            Drag your CV here, or choose a file. PDF or DOCX, up to 5 MB.
          </p>
        </div>
        <label
          className={`${buttonBase} cursor-pointer border-transparent bg-accent text-on-accent hover:bg-accent-hover has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent`}
        >
          Choose file
          <input type="file" accept=".pdf,.docx" onChange={handleInput} className="sr-only" />
        </label>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-sm bg-danger-subtle p-3 text-sm text-danger-text"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="mt-px shrink-0"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v5M12 16h.01" />
          </svg>
          <span>{error}</span>
        </div>
      )}

      <div
        role="separator"
        aria-label="or"
        className="flex items-center gap-3 text-[13px] leading-[18px] text-ink-muted"
      >
        <span className="h-px flex-1 bg-border" />
        <span>or</span>
        <span className="h-px flex-1 bg-border" />
      </div>

      {pasteOpen ? (
        <div className="flex flex-col gap-2">
          <label htmlFor="cv-text" className="text-sm font-medium">
            CV text
          </label>
          <textarea
            id="cv-text"
            rows={10}
            value={text}
            onChange={(e) => {
              setText(e.target.value)
              setPasteError('')
            }}
            placeholder="Paste the full text of your CV…"
            aria-invalid={!!pasteError}
            aria-describedby="cv-text-msg"
            className={`w-full resize-y rounded-sm border bg-surface px-3 py-2 text-sm leading-[22px] text-ink placeholder:text-ink-subtle hover:border-ink-muted focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,99,235,0.25)] focus:outline-none ${
              pasteError ? 'border-danger-text' : 'border-border-strong'
            }`}
          />
          <p
            id="cv-text-msg"
            className={`text-[13px] leading-[18px] ${pasteError ? 'text-danger-text' : 'text-ink-muted'}`}
          >
            {pasteError ||
              (length
                ? `${length.toLocaleString('en')} characters`
                : "Plain text is fine — formatting doesn't matter.")}
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setPasteOpen(false)
                setPasteError('')
              }}
              className={`${buttonBase} border-transparent text-ink-muted hover:bg-muted hover:text-ink`}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleUseText}
              className={`${buttonBase} border-border-control bg-surface text-ink hover:bg-muted`}
            >
              Use this text
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setPasteOpen(true)}
          className={`${buttonBase} self-center border-border-control bg-surface text-ink hover:bg-muted`}
        >
          Paste CV text instead
        </button>
      )}
    </section>
  )
}
