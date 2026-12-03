import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { errorMessage } from '../../api/errors'
import { STATUSES } from '../../types/application'
import type { Status } from '../../types/application'

export interface NewApplication {
  company: string
  position: string
  url: string
  status: Status
}

interface AddApplicationModalProps {
  onClose: () => void
  onAdd: (application: NewApplication) => Promise<void>
}

// The backend only allows a new application to be saved or already applied.
const NEW_STATUSES: Status[] = ['Wishlist', 'Applied']

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

const inputBase =
  'min-h-10 w-full rounded-sm border bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-subtle hover:border-ink-muted focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,99,235,0.25)] focus:outline-none max-md:min-h-11'

function isStatus(value: string): value is Status {
  return STATUSES.some((s) => s === value)
}

export default function AddApplicationModal({ onClose, onAdd }: AddApplicationModalProps) {
  const [company, setCompany] = useState('')
  const [position, setPosition] = useState('')
  const [url, setUrl] = useState('')
  const [status, setStatus] = useState<Status>('Wishlist')
  const [companyError, setCompanyError] = useState('')
  const [positionError, setPositionError] = useState('')
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')

  const companyRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    companyRef.current?.focus()
  }, [])

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && !saving) onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose, saving])

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const nextCompanyError = company.trim() ? '' : 'Enter a company name.'
    const nextPositionError = position.trim() ? '' : 'Enter the position title.'
    setCompanyError(nextCompanyError)
    setPositionError(nextPositionError)
    if (nextCompanyError || nextPositionError) return

    setSaving(true)
    setSaveError('')
    try {
      await onAdd({ company: company.trim(), position: position.trim(), url: url.trim(), status })
    } catch (error) {
      setSaveError(errorMessage(error, "We couldn't add the application. Please try again."))
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center bg-scrim p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-title"
        className="flex w-full max-w-120 flex-col rounded-md border border-border bg-surface shadow-overlay"
      >
        <div className="flex items-center justify-between gap-4 pt-4 pr-4 pl-6">
          <h2 id="add-title" className="text-lg font-semibold">
            Add application
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className={`inline-flex size-10 items-center justify-center rounded-sm text-ink-muted hover:bg-muted hover:text-ink max-md:size-11 ${focusRing}`}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <form noValidate onSubmit={handleSubmit}>
          <div className="flex flex-col gap-4 px-6 pt-4 pb-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="f-company" className="text-sm font-medium">
                Company
              </label>
              <input
                id="f-company"
                ref={companyRef}
                value={company}
                onChange={(e) => {
                  setCompany(e.target.value)
                  setCompanyError('')
                }}
                placeholder="e.g. Northwind Labs"
                aria-invalid={!!companyError}
                aria-describedby={companyError ? 'f-company-err' : undefined}
                className={`${inputBase} ${companyError ? 'border-danger-text' : 'border-border-strong'}`}
              />
              {companyError && (
                <p id="f-company-err" className="text-[13px] leading-[18px] text-danger-text">
                  {companyError}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="f-position" className="text-sm font-medium">
                Position
              </label>
              <input
                id="f-position"
                value={position}
                onChange={(e) => {
                  setPosition(e.target.value)
                  setPositionError('')
                }}
                placeholder="e.g. Frontend Engineer"
                aria-invalid={!!positionError}
                aria-describedby={positionError ? 'f-position-err' : undefined}
                className={`${inputBase} ${positionError ? 'border-danger-text' : 'border-border-strong'}`}
              />
              {positionError && (
                <p id="f-position-err" className="text-[13px] leading-[18px] text-danger-text">
                  {positionError}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="f-url" className="text-sm font-medium">
                Job ad URL <span className="font-normal text-ink-muted">(optional)</span>
              </label>
              <input
                id="f-url"
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://"
                className={`${inputBase} border-border-strong`}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="f-status" className="text-sm font-medium">
                Status
              </label>
              <select
                id="f-status"
                value={status}
                onChange={(e) => {
                  if (isStatus(e.target.value)) setStatus(e.target.value)
                }}
                className={`${inputBase} border-border-strong`}
              >
                {NEW_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {saveError && (
              <p role="alert" className="text-[13px] leading-[18px] text-danger-text">
                {saveError}
              </p>
            )}
          </div>

          <div className="flex justify-end gap-2 border-t border-border px-6 py-4">
            <button
              type="button"
              onClick={onClose}
              className={`inline-flex min-h-10 items-center justify-center rounded-sm px-4 text-sm font-medium text-ink-muted hover:bg-muted hover:text-ink max-md:min-h-11 ${focusRing}`}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className={`inline-flex min-h-10 items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-transparent bg-accent px-4 text-sm font-medium text-on-accent transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:border-border disabled:bg-muted disabled:text-ink-subtle max-md:min-h-11 ${focusRing}`}
            >
              {saving && (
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
              {saving ? 'Adding…' : 'Add application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
