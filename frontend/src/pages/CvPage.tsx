import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import CvAnalysisResult from '../components/cv/CvAnalysisResult'
import CvDropZone from '../components/cv/CvDropZone'
import DeleteCvDialog from '../components/cv/DeleteCvDialog'
import type { CvFile, CvStatus } from '../types/cv'

const MAX_SIZE = 5 * 1024 * 1024

const SAMPLE_FILE: CvFile = {
  name: 'cv-frontend-2026.pdf',
  meta: 'PDF · 1.2 MB · Uploaded Nov 28',
}

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

const panel = 'flex flex-col rounded-md border border-border bg-surface'

const skeleton =
  'animate-[pulse_1.4s_ease-in-out_infinite] rounded-[4px] bg-border motion-reduce:animate-none'

function formatSize(bytes: number) {
  return bytes >= 1024 * 1024
    ? `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`
}

function FileIcon({ size, strokeWidth }: { size: number; strokeWidth: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0 text-ink-muted"
    >
      <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z" />
      <path d="M14 3v5h5" />
    </svg>
  )
}

export default function CvPage() {
  const [status, setStatus] = useState<CvStatus>('done')
  const [file, setFile] = useState<CvFile | null>(SAMPLE_FILE)
  const [progress, setProgress] = useState(0)
  const [fileError, setFileError] = useState('')
  const [confirmOpen, setConfirmOpen] = useState(false)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => {
    const pending = timers.current
    return () => pending.forEach(clearTimeout)
  }, [])

  function later(fn: () => void, ms: number) {
    timers.current.push(setTimeout(fn, ms))
  }

  function analyse() {
    setStatus('analysing')
    later(() => setStatus('done'), 1800)
  }

  function handleFile(picked: File) {
    const ext = picked.name.toLowerCase().split('.').pop()
    if (ext !== 'pdf' && ext !== 'docx') {
      setStatus('empty')
      setFile(null)
      setFileError(
        `${picked.name} isn't a PDF or DOCX. Save your CV in one of those formats and try again.`,
      )
      return
    }
    if (picked.size > MAX_SIZE) {
      setStatus('empty')
      setFile(null)
      setFileError(`${picked.name} is ${formatSize(picked.size)}. Upload a file up to 5 MB.`)
      return
    }
    setFileError('')
    setFile({
      name: picked.name,
      meta: `${ext.toUpperCase()} · ${formatSize(picked.size)} · Uploaded just now`,
    })
    setStatus('uploading')
    setProgress(10)
    later(() => setProgress(40), 350)
    later(() => setProgress(75), 700)
    later(() => {
      setProgress(100)
      setStatus('ready')
    }, 1050)
  }

  function handlePaste(text: string) {
    setFileError('')
    setFile({
      name: 'Pasted CV text',
      meta: `${text.length.toLocaleString('en')} characters · Added just now`,
    })
    setStatus('ready')
  }

  function handleReplace(e: ChangeEvent<HTMLInputElement>) {
    const picked = e.target.files?.[0]
    e.target.value = ''
    if (picked) handleFile(picked)
  }

  function handleDelete() {
    setFile(null)
    setFileError('')
    setStatus('empty')
    setConfirmOpen(false)
  }

  const hasFile = file !== null && status !== 'empty' && status !== 'uploading'
  const analysing = status === 'analysing'

  return (
    <>
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold">CV</h1>
        <p className="text-sm text-ink-muted">The AI uses your CV to match you with each job ad.</p>
      </header>

      <div className="flex max-w-220 flex-col gap-4">
        {status === 'empty' && (
          <CvDropZone error={fileError} onFile={handleFile} onPaste={handlePaste} />
        )}

        {status === 'uploading' && file && (
          <section
            aria-busy="true"
            aria-label="Uploading CV"
            className={`${panel} gap-3 px-6 py-5`}
          >
            <div className="flex items-center gap-3">
              <FileIcon size={20} strokeWidth={1.75} />
              <span className="min-w-0 flex-1 truncate text-sm font-medium">{file.name}</span>
              <span role="status" className="text-[13px] leading-[18px] text-ink-muted">
                Uploading… {progress}%
              </span>
            </div>
            <div
              role="progressbar"
              aria-label="Upload progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              className="h-1 overflow-hidden rounded-[2px] bg-muted"
            >
              <div
                className="h-full bg-accent transition-[width] duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </section>
        )}

        {hasFile && (
          <section
            aria-label="Your CV"
            className={`${panel} flex-row flex-wrap items-center gap-4 py-4 pr-4 pl-6`}
          >
            <FileIcon size={24} strokeWidth={1.5} />
            <div className="flex min-w-0 flex-[1_1_220px] flex-col">
              <span className="truncate text-sm font-semibold">{file.name}</span>
              <span className="text-[13px] leading-[18px] text-ink-muted">{file.meta}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <label
                className={`inline-flex min-h-10 cursor-pointer items-center justify-center rounded-sm px-4 text-sm font-medium text-ink-muted transition-colors hover:bg-muted hover:text-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent max-md:min-h-11`}
              >
                Replace
                <input
                  type="file"
                  accept=".pdf,.docx"
                  onChange={handleReplace}
                  className="sr-only"
                />
              </label>
              <button
                type="button"
                onClick={() => setConfirmOpen(true)}
                className={`inline-flex min-h-10 items-center justify-center rounded-sm px-4 text-sm font-medium text-danger-text hover:bg-danger-subtle max-md:min-h-11 ${focusRing}`}
              >
                Delete
              </button>
              <button
                type="button"
                disabled={analysing}
                onClick={analyse}
                className={`inline-flex min-h-10 items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-transparent bg-accent px-4 text-sm font-medium text-on-accent transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:border-border disabled:bg-muted disabled:text-ink-subtle max-md:min-h-11 ${focusRing}`}
              >
                {analysing && (
                  <svg
                    className="animate-spin motion-reduce:animate-none"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M21 12a9 9 0 1 1-9-9" />
                  </svg>
                )}
                {status === 'ready'
                  ? 'Analyse CV'
                  : analysing
                    ? 'Analysing…'
                    : status === 'error'
                      ? 'Try again'
                      : 'Analyse again'}
              </button>
            </div>
          </section>
        )}

        <div aria-live="polite" className="flex flex-col gap-4">
          {status === 'ready' && (
            <div className="rounded-md border border-dashed border-border-control p-6 text-sm text-ink-muted">
              Your CV is uploaded. Click Analyse CV to get a summary, detected skills, experience
              highlights, strengths and gaps.
            </div>
          )}

          {analysing && (
            <section aria-busy="true" className={`${panel} gap-4 p-6`}>
              <p role="status" className="text-sm font-medium text-ink-muted">
                Analysing your CV… this takes a few seconds.
              </p>
              <div className={`h-3.5 w-2/5 ${skeleton}`} />
              <div className={`h-3 w-[92%] ${skeleton}`} />
              <div className={`h-3 w-[84%] ${skeleton}`} />
              <div className="flex flex-wrap gap-2">
                <div className={`h-7 w-18 ${skeleton}`} />
                <div className={`h-7 w-24 ${skeleton}`} />
                <div className={`h-7 w-16 ${skeleton}`} />
                <div className={`h-7 w-22 ${skeleton}`} />
              </div>
              <div className={`h-3 w-[70%] ${skeleton}`} />
            </section>
          )}

          {status === 'error' && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-md bg-danger-subtle p-4 text-sm text-danger-text"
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
              <span>
                We couldn't analyse your CV. If it's a scanned image, upload a text-based PDF or
                DOCX, or paste the text. Then click Try again.
              </span>
            </div>
          )}

          {status === 'done' && <CvAnalysisResult />}
        </div>
      </div>

      {confirmOpen && file && (
        <DeleteCvDialog
          fileName={file.name}
          onCancel={() => setConfirmOpen(false)}
          onConfirm={handleDelete}
        />
      )}
    </>
  )
}
