import { Link } from 'react-router-dom'
import { useTheme } from '../hooks/useTheme'

export default function NotFoundPage() {
  useTheme() // applies the saved or system theme; this page has no toggle

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 bg-bg px-4 py-12 text-ink">
      <p className="text-base font-semibold">AI Job Tracker</p>
      <div className="flex max-w-100 flex-col items-center gap-4 text-center">
        <h1 className="text-2xl font-semibold">Page not found</h1>
        <p className="text-sm text-ink-muted">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/board"
          className="inline-flex min-h-10 items-center justify-center rounded-sm bg-accent px-4 text-sm font-medium text-on-accent transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent max-md:min-h-11"
        >
          Go to board
        </Link>
      </div>
    </main>
  )
}
