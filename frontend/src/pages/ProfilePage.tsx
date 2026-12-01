import { useState } from 'react'
import type { KeyboardEvent } from 'react'

const SAMPLE_EMAIL = 'you@example.com'
const SAMPLE_SKILLS = [
  'React',
  'TypeScript',
  'JavaScript',
  'CSS',
  'HTML',
  'REST APIs',
  'Git',
  'Jest',
  'Node.js',
  'Figma',
]

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

export default function ProfilePage() {
  const [skills, setSkills] = useState(SAMPLE_SKILLS)
  const [draft, setDraft] = useState('')
  const [error, setError] = useState('')
  const [added, setAdded] = useState('')

  function addSkill() {
    const value = draft.trim()
    if (!value) {
      setError('Type a skill first.')
      setAdded('')
      return
    }
    if (skills.some((s) => s.toLowerCase() === value.toLowerCase())) {
      setError(`${value} is already in your list.`)
      setAdded('')
      return
    }
    setSkills([...skills, value])
    setDraft('')
    setError('')
    setAdded(`${value} added.`)
  }

  function removeSkill(name: string) {
    setSkills(skills.filter((s) => s !== name))
    setError('')
    setAdded('')
  }

  function handleKeyDown(e: KeyboardEvent) {
    if (e.key === 'Enter') {
      e.preventDefault()
      addSkill()
    }
  }

  return (
    <>
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold">Profile</h1>
        <p className="text-sm text-ink-muted">Signed in as {SAMPLE_EMAIL}</p>
      </header>

      <section
        aria-labelledby="h-skills"
        className="flex max-w-180 flex-col gap-6 rounded-md border border-border bg-surface p-6"
      >
        <div className="flex flex-col gap-1">
          <h2 id="h-skills" className="text-base font-semibold">
            Your skills
          </h2>
          <p className="text-sm text-ink-muted">
            The AI compares these with each job description to show matched and missing skills.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="skill" className="text-sm font-medium">
            Add a skill
          </label>
          <div className="flex flex-wrap gap-2">
            <input
              id="skill"
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value)
                setError('')
                setAdded('')
              }}
              onKeyDown={handleKeyDown}
              placeholder="e.g. TypeScript, SQL, Figma"
              aria-invalid={!!error}
              aria-describedby="skill-msg"
              className={`min-h-10 flex-[1_1_240px] rounded-sm border bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-subtle hover:border-ink-muted focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,99,235,0.25)] focus:outline-none max-md:min-h-11 ${
                error ? 'border-danger-text' : 'border-border-strong'
              }`}
            />
            <button
              type="button"
              onClick={addSkill}
              className={`inline-flex min-h-10 items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-accent px-4 text-sm font-medium text-on-accent transition-colors hover:bg-accent-hover max-md:min-h-11 ${focusRing}`}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
              Add skill
            </button>
          </div>
          <p
            id="skill-msg"
            role="status"
            className={`text-[13px] leading-[18px] ${error ? 'text-danger-text' : 'text-ink-muted'}`}
          >
            {error || added || 'Press Enter to add.'}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-[13px] leading-[18px] font-semibold text-ink-muted">
            {skills.length === 1 ? '1 skill' : `${skills.length} skills`}
          </h3>
          {skills.length > 0 ? (
            <ul className="flex flex-wrap gap-2">
              {skills.map((name) => (
                <li
                  key={name}
                  className="inline-flex h-8 items-center gap-0.5 rounded-sm border border-border bg-muted pr-1 pl-3 text-sm font-medium text-ink"
                >
                  {name}
                  <button
                    type="button"
                    aria-label={`Remove ${name}`}
                    onClick={() => removeSkill(name)}
                    className={`inline-flex size-6 items-center justify-center rounded-[4px] text-ink-muted hover:bg-border hover:text-ink ${focusRing}`}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-sm border border-dashed border-border-control p-6 text-sm text-ink-muted">
              No skills yet. Add the tools, languages and methods you work with — the skills match
              on each application depends on this list.
            </div>
          )}
        </div>

        <p className="text-xs text-ink-muted">Changes save automatically.</p>
      </section>
    </>
  )
}
