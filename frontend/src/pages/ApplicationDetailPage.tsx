import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import AiAssistant from '../components/detail/AiAssistant'
import DeleteApplicationDialog from '../components/detail/DeleteApplicationDialog'
import { sampleApplications } from '../data/sampleApplications'
import { STATUSES } from '../types/application'
import type { Application, Status } from '../types/application'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

const inputBase =
  'min-h-10 w-full rounded-sm border border-border-strong bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-subtle hover:border-ink-muted focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,99,235,0.25)] focus:outline-none max-md:min-h-11'

const panel = 'flex flex-col gap-4 rounded-md border border-border bg-surface p-6'

function isStatus(value: string): value is Status {
  return STATUSES.some((s) => s === value)
}

function BackLink() {
  return (
    <Link
      to="/board"
      className={`-ml-3 flex min-h-10 items-center gap-3 self-start rounded-sm px-3 text-sm font-medium text-ink-muted hover:bg-muted hover:text-ink max-md:min-h-11 ${focusRing}`}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M19 12H5M11 6l-6 6 6 6" />
      </svg>
      Back to board
    </Link>
  )
}

function ApplicationDetail({ application }: { application: Application }) {
  const navigate = useNavigate()
  const [company, setCompany] = useState(application.company)
  const [position, setPosition] = useState(application.position)
  const [status, setStatus] = useState<Status>(application.status)
  const [url, setUrl] = useState(application.url ?? '')
  const [description, setDescription] = useState(application.description ?? '')
  const [notes, setNotes] = useState(application.notes ?? '')
  const [dirty, setDirty] = useState(false)
  const [savedLabel, setSavedLabel] = useState('All changes saved')
  const [confirmOpen, setConfirmOpen] = useState(false)

  function edit<T>(setter: (value: T) => void) {
    return (value: T) => {
      setter(value)
      setDirty(true)
    }
  }

  function handleSave() {
    setDirty(false)
    setSavedLabel('Saved just now')
  }

  return (
    <>
      <BackLink />

      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <p className="text-sm font-medium text-ink-muted">{company}</p>
          <h1 className="text-2xl font-semibold">{position}</h1>
        </div>
        <div className="flex items-center gap-4">
          <span role="status" className="text-[13px] leading-[18px] text-ink-muted">
            {dirty ? 'Unsaved changes' : savedLabel}
          </span>
          <button
            type="button"
            disabled={!dirty}
            onClick={handleSave}
            className={`inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-sm border border-transparent bg-accent px-4 text-sm font-medium text-on-accent transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:border-border disabled:bg-muted disabled:text-ink-subtle max-md:min-h-11 ${focusRing}`}
          >
            Save changes
          </button>
        </div>
      </header>

      <div className="flex flex-wrap items-start gap-6">
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-6">
          <section aria-labelledby="h-details" className={panel}>
            <h2 id="h-details" className="text-base font-semibold">
              Details
            </h2>
            <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
              <div className="flex flex-col gap-2">
                <label htmlFor="d-company" className="text-sm font-medium">
                  Company
                </label>
                <input
                  id="d-company"
                  value={company}
                  onChange={(e) => edit(setCompany)(e.target.value)}
                  className={inputBase}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="d-status" className="text-sm font-medium">
                  Status
                </label>
                <select
                  id="d-status"
                  value={status}
                  onChange={(e) => {
                    if (isStatus(e.target.value)) edit(setStatus)(e.target.value)
                  }}
                  className={inputBase}
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="d-position" className="text-sm font-medium">
                Position
              </label>
              <input
                id="d-position"
                value={position}
                onChange={(e) => edit(setPosition)(e.target.value)}
                className={inputBase}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="d-url" className="text-sm font-medium">
                Job ad URL
              </label>
              <div className="flex gap-2">
                <input
                  id="d-url"
                  type="url"
                  value={url}
                  onChange={(e) => edit(setUrl)(e.target.value)}
                  className={inputBase}
                />
                {url.trim() && (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener"
                    aria-label="Open job ad in a new tab"
                    className={`inline-flex size-10 shrink-0 items-center justify-center rounded-sm text-ink-muted hover:bg-muted hover:text-ink max-md:size-11 ${focusRing}`}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M14 4h6v6" />
                      <path d="M20 4l-9 9" />
                      <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="d-desc" className="text-sm font-medium">
                Job description
              </label>
              <textarea
                id="d-desc"
                rows={12}
                value={description}
                onChange={(e) => edit(setDescription)(e.target.value)}
                className={`${inputBase} resize-y leading-[22px]`}
              />
              <p className="text-xs text-ink-muted">
                Paste the full ad. The AI blocks use this text.
              </p>
            </div>
          </section>

          <section aria-labelledby="h-notes" className={panel}>
            <h2 id="h-notes" className="text-base font-semibold">
              <label htmlFor="d-notes">Notes</label>
            </h2>
            <textarea
              id="d-notes"
              rows={6}
              placeholder="Contacts, salary range, follow-up dates…"
              value={notes}
              onChange={(e) => edit(setNotes)(e.target.value)}
              className={`${inputBase} resize-y leading-[22px]`}
            />
          </section>

          <div>
            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              className={`-ml-4 inline-flex min-h-10 items-center justify-center rounded-sm px-4 text-sm font-medium text-danger-text hover:bg-danger-subtle max-md:min-h-11 ${focusRing}`}
            >
              Delete application
            </button>
          </div>
        </div>

        <AiAssistant />
      </div>

      {confirmOpen && (
        <DeleteApplicationDialog
          company={company}
          position={position}
          onCancel={() => setConfirmOpen(false)}
          onConfirm={() => navigate('/board')}
        />
      )}
    </>
  )
}

export default function ApplicationDetailPage() {
  const { id } = useParams()
  const application = sampleApplications.find((a) => String(a.id) === id)

  if (!application) {
    return (
      <>
        <BackLink />
        <h1 className="text-2xl font-semibold">Application not found</h1>
      </>
    )
  }

  return <ApplicationDetail key={application.id} application={application} />
}
