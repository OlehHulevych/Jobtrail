import { useEffect, useRef, useState } from 'react'
import { isAxiosError } from 'axios'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { githubLogin, githubRegister, saveTokens } from '../api/auth'
import { GITHUB_MODE_KEY, GITHUB_STATE_KEY, startGithubAuth } from './LoginPage'

function getErrorMessage(err: unknown, isRegister: boolean) {
  if (isAxiosError(err)) {
    if (!err.response) return "Couldn't reach the server. Check your connection and try again."
    if (err.response.status === 401)
      return "GitHub sign-in didn't work. Make sure your GitHub account has a verified primary email."
    if (err.response.status === 404 && !isRegister)
      return 'No account found for this email. Create an account first.'
    if (err.response.status === 409 && isRegister)
      return 'An account with this email already exists. Log in instead.'
  }
  return 'Something went wrong. Try again.'
}

export default function GithubCallbackPage() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [error, setError] = useState('')
  const started = useRef(false)

  useEffect(() => {
    if (started.current) return
    started.current = true

    const code = params.get('code')
    const state = params.get('state')
    const expectedState = sessionStorage.getItem(GITHUB_STATE_KEY)
    const isRegister = sessionStorage.getItem(GITHUB_MODE_KEY) === 'register'
    sessionStorage.removeItem(GITHUB_STATE_KEY)
    sessionStorage.removeItem(GITHUB_MODE_KEY)

    async function run() {
      if (!code || !state || state !== expectedState) {
        setError('GitHub sign-in was cancelled or expired. Try again.')
        return
      }
      try {
        if (isRegister) {
          await githubRegister(code)
          // GitHub codes are single-use, so get a fresh one to log in.
          startGithubAuth('login')
          return
        }
        saveTokens(await githubLogin(code))
        navigate('/board', { replace: true })
      } catch (err) {
        setError(getErrorMessage(err, isRegister))
      }
    }
    run()
  }, [params, navigate])

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-bg px-4 py-12 text-ink">
      {error ? (
        <>
          <p
            role="alert"
            className="max-w-100 rounded-sm border border-danger-text bg-danger-subtle px-3 py-2 text-sm text-danger-text"
          >
            {error}
          </p>
          <Link
            to="/login"
            className="rounded-[2px] text-sm text-accent-text underline underline-offset-2 hover:text-accent-text-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Back to log in
          </Link>
        </>
      ) : (
        <p className="text-sm text-ink-muted">Signing you in with GitHub…</p>
      )}
    </main>
  )
}
