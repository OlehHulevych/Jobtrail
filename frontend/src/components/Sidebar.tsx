import type { ReactNode } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { logout } from '../api/auth'
import { useTheme } from '../hooks/useTheme'

const itemBase =
  'flex min-h-10 w-full items-center gap-3 whitespace-nowrap rounded-sm px-3 text-left text-sm font-medium text-ink-muted hover:bg-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent max-md:min-h-11 max-md:w-auto'

function Icon({ children }: { children: ReactNode }) {
  return (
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
    >
      {children}
    </svg>
  )
}

const navItems = [
  {
    to: '/board',
    label: 'Board',
    icon: (
      <Icon>
        <rect x="3" y="4" width="5" height="16" rx="1" />
        <rect x="10" y="4" width="5" height="10" rx="1" />
        <rect x="17" y="4" width="4" height="13" rx="1" />
      </Icon>
    ),
  },
  {
    to: '/dashboard',
    label: 'Dashboard',
    icon: (
      <Icon>
        <path d="M3 20h18" />
        <path d="M6 16v-5" />
        <path d="M11 16V6" />
        <path d="M16 16v-8" />
      </Icon>
    ),
  },
  {
    to: '/cv',
    label: 'CV',
    icon: (
      <Icon>
        <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z" />
        <path d="M14 3v5h5" />
        <path d="M9 13h6M9 17h4" />
      </Icon>
    ),
  },
]

export default function Sidebar() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <aside className="flex w-58 shrink-0 flex-col gap-6 border-r border-border bg-surface px-4 py-6 max-md:w-full max-md:flex-row max-md:items-center max-md:gap-1 max-md:overflow-x-auto max-md:border-r-0 max-md:border-b max-md:px-3 max-md:py-2">
      <Link
        to="/board"
        className="mx-3 whitespace-nowrap text-base font-semibold text-ink hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent max-md:hidden"
      >
        AI Job Tracker
      </Link>

      <nav aria-label="Main" className="flex flex-col gap-1 max-md:flex-row">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `${itemBase} ${isActive ? 'bg-accent-subtle text-accent-text' : ''}`
            }
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-1 max-md:mt-0 max-md:ml-auto max-md:flex-row">
        <button type="button" className={itemBase} onClick={toggleTheme} aria-pressed={isDark}>
          {isDark ? (
            <Icon>
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </Icon>
          ) : (
            <Icon>
              <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
            </Icon>
          )}
          <span>Dark mode</span>
        </button>
        <button type="button" className={itemBase} onClick={handleLogout}>
          <Icon>
            <path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4" />
            <path d="M10 17l-5-5 5-5" />
            <path d="M5 12h11" />
          </Icon>
          <span>Log out</span>
        </button>
      </div>
    </aside>
  )
}
