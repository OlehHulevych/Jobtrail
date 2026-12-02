import { useState } from 'react'
import type { FormEvent } from 'react'
import { isAxiosError } from 'axios'
import { useNavigate } from 'react-router-dom'
import { googleLogin, googleRegister, login, register, saveTokens } from '../api/auth'
import GoogleSignInButton from '../components/GoogleSignInButton'
import githubLogo from '../assets/github-logo.png'
import { useTheme } from '../hooks/useTheme'

type Mode = 'login' | 'register'

export const GITHUB_MODE_KEY = 'ajt-github-mode'
export const GITHUB_STATE_KEY = 'ajt-github-state'

export function startGithubAuth(mode: Mode) {
  const state = crypto.randomUUID()
  sessionStorage.setItem(GITHUB_STATE_KEY, state)
  sessionStorage.setItem(GITHUB_MODE_KEY, mode)
  const params = new URLSearchParams({
    client_id: import.meta.env.VITE_GITHUB_CLIENT_ID,
    scope: 'user:email',
    state,
  })
  window.location.assign(`https://github.com/login/oauth/authorize?${params}`)
}

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

const btn = `inline-flex min-h-11 w-full items-center justify-center gap-3 whitespace-nowrap rounded-sm border border-transparent px-4 text-sm font-semibold transition-colors ${focusRing}`

const inputBase =
  'min-h-10 w-full rounded-sm border bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-subtle hover:border-ink-muted focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,99,235,0.25)] focus:outline-none max-md:min-h-11'

const link = `rounded-[2px] text-sm text-accent-text underline underline-offset-2 hover:text-accent-text-hover ${focusRing}`

function getErrorMessage(err: unknown, isRegister: boolean) {
  if (isAxiosError(err)) {
    if (!err.response) return "Couldn't reach the server. Check your connection and try again."
    if (err.response.status === 401)
      return 'Email or password is incorrect. Try again or reset your password.'
    if (err.response.status === 404 && !isRegister)
      return 'No account found for this email. Create an account first.'
    if (err.response.status === 409 && isRegister)
      return 'An account with this email already exists. Log in instead.'
  }
  return 'Something went wrong. Try again.'
}

export default function LoginPage() {
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  const [mode, setMode] = useState<Mode>('login')
  const [name, setName] = useState('')
  const [nameError, setNameError] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const isRegister = mode === 'register'

  function switchMode() {
    setMode(isRegister ? 'login' : 'register')
    setNameError('')
    setEmailError('')
    setPasswordError('')
    setFormError('')
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = email.trim()
    const trimmedName = name.trim()
    let nextNameError = ''
    let nextEmailError = ''
    let nextPasswordError = ''

    if (isRegister && !trimmedName) nextNameError = 'Enter your name.'

    if (!trimmed) nextEmailError = 'Enter your email.'
    else if (!/^\S+@\S+\.\S+$/.test(trimmed))
      nextEmailError = 'Enter a valid email, like name@example.com.'

    if (!password) nextPasswordError = 'Enter your password.'
    else if (isRegister && password.length < 8) nextPasswordError = 'Use at least 8 characters.'

    setNameError(nextNameError)
    setEmailError(nextEmailError)
    setPasswordError(nextPasswordError)
    setFormError('')
    if (nextNameError || nextEmailError || nextPasswordError) return

    setIsSubmitting(true)
    try {
      if (isRegister) await register(trimmedName, trimmed, password)
      saveTokens(await login(trimmed, password))
      navigate('/board')
    } catch (err) {
      setFormError(getErrorMessage(err, isRegister))
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleGoogleCredential(idToken: string) {
    setFormError('')
    setIsSubmitting(true)
    try {
      if (isRegister) await googleRegister(idToken)
      saveTokens(await googleLogin(idToken))
      navigate('/board')
    } catch (err) {
      setFormError(getErrorMessage(err, isRegister))
    } finally {
      setIsSubmitting(false)
    }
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
          <GoogleSignInButton
            mode={mode}
            isDark={isDark}
            onCredential={handleGoogleCredential}
            onError={() => setFormError("Couldn't load Google sign-in. Check your connection and try again.")}
          />
          <button
            type="button"
            onClick={() => startGithubAuth(mode)}
            className={`${btn} bg-[#24292f] text-on-accent hover:bg-black dark:border-border-control`}
          >
            <span className="inline-flex size-7 items-center justify-center rounded-full bg-white">
              <img src={githubLogo} alt="" className="block size-5.5" />
            </span>
            Continue with GitHub
          </button>
        </div>

        <div role="separator" aria-label="or" className="flex items-center gap-3 text-[13px] leading-[18px] text-ink-muted">
          <span className="h-px flex-1 bg-border" />
          <span>{isRegister ? 'or sign up with email' : 'or log in with email'}</span>
          <span className="h-px flex-1 bg-border" />
        </div>

        {formError && (
          <p
            role="alert"
            className="rounded-sm border border-danger-text bg-danger-subtle px-3 py-2 text-sm text-danger-text"
          >
            {formError}
          </p>
        )}

        <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            {isRegister && (
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-medium">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    setNameError('')
                  }}
                  aria-invalid={!!nameError}
                  aria-describedby={nameError ? 'name-err' : undefined}
                  className={`${inputBase} ${nameError ? 'border-danger-text' : 'border-border-strong'}`}
                />
                {nameError && (
                  <p id="name-err" className="text-[13px] leading-[18px] text-danger-text">
                    {nameError}
                  </p>
                )}
              </div>
            )}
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
            disabled={isSubmitting}
            className={`inline-flex min-h-10 w-full items-center justify-center rounded-sm bg-accent px-4 text-sm font-medium text-on-accent transition-colors hover:bg-accent-hover disabled:opacity-60 max-md:min-h-11 ${focusRing}`}
          >
            {isSubmitting
              ? isRegister
                ? 'Creating account…'
                : 'Logging in…'
              : isRegister
                ? 'Create account'
                : 'Log in'}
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
