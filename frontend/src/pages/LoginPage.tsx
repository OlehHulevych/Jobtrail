import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import githubLogo from '../assets/github-logo.png'
import googleLogo from '../assets/google-logo.png'
import { useTheme } from '../hooks/useTheme'

type Mode = 'login' | 'register'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

const btn = `inline-flex min-h-11 w-full items-center justify-center gap-3 whitespace-nowrap rounded-sm border border-transparent px-4 text-sm font-semibold transition-colors ${focusRing}`

const inputBase =
  'min-h-10 w-full rounded-sm border bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-subtle hover:border-ink-muted focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,99,235,0.25)] focus:outline-none max-md:min-h-11'

const link = `rounded-[2px] text-sm text-accent-text underline underline-offset-2 hover:text-accent-text-hover ${focusRing}`

export default function LoginPage() {
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  const [mode, setMode] = useState<Mode>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')

  const isRegister = mode === 'register'

  function switchMode() {
    setMode(isRegister ? 'login' : 'register')
    setEmailError('')
    setPasswordError('')
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = email.trim()
    let nextEmailError = ''
    let nextPasswordError = ''

    if (!trimmed) nextEmailError = 'Enter your email.'
    else if (!/^\S+@\S+\.\S+$/.test(trimmed))
      nextEmailError = 'Enter a valid email, like name@example.com.'

    if (!password) nextPasswordError = 'Enter your password.'
    else if (isRegister && password.length < 8) nextPasswordError = 'Use at least 8 characters.'

    setEmailError(nextEmailError)
    setPasswordError(nextPasswordError)
    if (nextEmailError || nextPasswordError) return

    navigate('/board')
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center gap-8 bg-bg px-4 py-12 text-ink">
      <button
        type="button"
        onClick={toggleTheme}
        aria-label="Dark mode"
        aria-pressed={isDark}
        className={`absolute top-4 right-4 inline-flex size-10 items-center justify-center rounded-sm border border-border-control bg-surface text-ink-muted hover:bg-muted hover:text-ink max-md:size-11 ${focusRing}`}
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
        >
          {isDark ? (
            <>
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </>
          ) : (
            <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
          )}
        </svg>
      </button>

      <p className="text-base font-semibold">AI Job Tracker</p>

      <div className="flex w-full max-w-100 flex-col gap-6 rounded-md border border-border bg-surface p-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-semibold">
            {isRegister ? 'Create your account' : 'Log in'}
          </h1>
          <p className="text-sm text-ink-muted">
            {isRegister
              ? 'Track every application and get AI help for each one.'
              : 'Welcome back. Pick up where you left off.'}
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <Link to="/board" className={`${btn} bg-[#1a73e8] text-on-accent hover:bg-[#1765cc]`}>
            <span className="inline-flex size-7 items-center justify-center rounded-[4px] bg-white">
              <img src={googleLogo} alt="" className="block size-4.5" />
            </span>
            Continue with Google
          </Link>
          <Link
            to="/board"
            className={`${btn} bg-[#24292f] text-on-accent hover:bg-black dark:border-border-control`}
          >
            <span className="inline-flex size-7 items-center justify-center rounded-full bg-white">
              <img src={githubLogo} alt="" className="block size-5.5" />
            </span>
            Continue with GitHub
          </Link>
        </div>

        <div role="separator" aria-label="or" className="flex items-center gap-3 text-[13px] leading-[18px] text-ink-muted">
          <span className="h-px flex-1 bg-border" />
          <span>{isRegister ? 'or sign up with email' : 'or log in with email'}</span>
          <span className="h-px flex-1 bg-border" />
        </div>

        <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setEmailError('')
                }}
                aria-invalid={!!emailError}
                aria-describedby={emailError ? 'email-err' : undefined}
                className={`${inputBase} ${emailError ? 'border-danger-text' : 'border-border-strong'}`}
              />
              {emailError && (
                <p id="email-err" className="text-[13px] leading-[18px] text-danger-text">
                  {emailError}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="password" className="text-sm font-medium">
                  Password
                </label>
                {!isRegister && (
                  <a href="#password" className={link}>
                    Forgot password?
                  </a>
                )}
              </div>
              <input
                id="password"
                type="password"
                autoComplete={isRegister ? 'new-password' : 'current-password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setPasswordError('')
                }}
                aria-invalid={!!passwordError}
                aria-describedby="pw-hint"
                className={`${inputBase} ${passwordError ? 'border-danger-text' : 'border-border-strong'}`}
              />
              {passwordError ? (
                <p id="pw-hint" className="text-[13px] leading-[18px] text-danger-text">
                  {passwordError}
                </p>
              ) : (
                isRegister && (
                  <p id="pw-hint" className="text-[13px] leading-[18px] text-ink-muted">
                    At least 8 characters.
                  </p>
                )
              )}
            </div>
          </div>

          <button
            type="submit"
            className={`inline-flex min-h-10 w-full items-center justify-center rounded-sm bg-accent px-4 text-sm font-medium text-on-accent transition-colors hover:bg-accent-hover max-md:min-h-11 ${focusRing}`}
          >
            {isRegister ? 'Create account' : 'Log in'}
          </button>
        </form>

        <p className="text-center text-sm text-ink-muted">
          {isRegister ? 'Already have an account?' : 'New here?'}{' '}
          <button type="button" onClick={switchMode} className={`${link} font-medium`}>
            {isRegister ? 'Log in' : 'Create an account'}
          </button>
        </p>
      </div>
    </main>
  )
}
