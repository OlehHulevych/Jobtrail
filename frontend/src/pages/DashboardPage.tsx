import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listApplications } from '../api/applications'
import { errorMessage } from '../api/errors'
import { STATUSES } from '../types/application'
import type { Application } from '../types/application'

export default function DashboardPage() {
  const [applications, setApplications] = useState<Application[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false
    listApplications()
      .then((loaded) => {
        if (!ignore) setApplications(loaded)
      })
      .catch((e) => {
        if (!ignore) setError(errorMessage(e, "We couldn't load your applications. Please refresh the page."))
      })
      .finally(() => {
        if (!ignore) setIsLoading(false)
      })
    return () => {
      ignore = true
    }
  }, [])

  const counts = STATUSES.map((status) => ({
    label: status,
    value: applications.filter((a) => a.status === status).length,
  }))
  const countOf = (status: string) => counts.find((c) => c.label === status)?.value ?? 0

  const total = applications.length
  const max = Math.max(1, ...counts.map((c) => c.value))

  const stats = [
    { label: 'Total applications', value: total },
    { label: 'In progress', value: countOf('Applied') + countOf('Interview') },
    { label: 'Interviews', value: countOf('Interview') },
    { label: 'Offers', value: countOf('Offer') },
  ]

  return (
    <>
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-ink-muted">An overview of your job search.</p>
      </header>

      {error && (
        <div role="alert" className="rounded-md bg-danger-subtle p-4 text-sm text-danger-text">
          {error}
        </div>
      )}

      <div aria-busy={isLoading} className="flex max-w-260 flex-col gap-6">
        <dl className="grid grid-cols-4 gap-4 max-md:grid-cols-2">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse gap-1 rounded-md border border-border bg-surface px-6 py-5"
            >
              <dt className="text-sm text-ink-muted">{stat.label}</dt>
              <dd className="text-3xl font-semibold text-ink tabular-nums">{isLoading ? '–' : stat.value}</dd>
            </div>
          ))}
        </dl>
        <p className="-mt-2 text-xs text-ink-muted">In progress = Applied + Interview.</p>

        <section
          aria-labelledby="h-chart"
          className="flex flex-col gap-6 rounded-md border border-border bg-surface p-6"
        >
          <div className="flex flex-col gap-1">
            <h2 id="h-chart" className="text-base font-semibold">
              Applications by status
            </h2>
            <p className="text-[13px] leading-[18px] text-ink-muted">
              {isLoading
                ? 'Loading applications…'
                : total > 0
                  ? `${total} applications in total`
                  : 'No applications yet'}
            </p>
          </div>

          {isLoading || error ? null : total > 0 ? (
            <ul className="flex flex-col gap-3">
              {counts.map((bar) => (
                <li
                  key={bar.label}
                  className="grid grid-cols-[96px_minmax(0,1fr)_32px] items-center gap-4"
                >
                  <span className="text-sm font-medium">{bar.label}</span>
                  <span aria-hidden="true" className="block h-6 overflow-hidden rounded-[4px] bg-muted">
                    <span
                      className="block h-full rounded-[4px] bg-chart"
                      style={{ width: `${(bar.value / max) * 100}%` }}
                    />
                  </span>
                  <span className="text-right text-sm font-semibold tabular-nums">{bar.value}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-col items-start gap-4 rounded-sm border border-dashed border-border-control p-6">
              <p className="text-sm text-ink-muted">
                Your numbers will show up here once you add applications.
              </p>
              <Link
                to="/board"
                className="inline-flex min-h-10 items-center justify-center rounded-sm bg-accent px-4 text-sm font-medium text-on-accent transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent max-md:min-h-11"
              >
                Go to board
              </Link>
            </div>
          )}
        </section>
      </div>
    </>
  )
}
