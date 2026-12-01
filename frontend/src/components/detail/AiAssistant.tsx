import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type BlockKey = 'analysis' | 'skills' | 'questions'
type BlockState = 'empty' | 'loading' | 'error' | 'done'

// Sample value until the CV comes from the API. Set to false to see the "no CV" state.
const HAS_CV = true

const SAMPLE_CV_NAME = 'cv-frontend-2026.pdf'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

const link = `rounded-[2px] text-accent-text underline underline-offset-2 hover:text-accent-text-hover ${focusRing}`

const BLOCKS: {
  key: BlockKey
  title: string
  desc: string
  emptyText: string
  loadingText: string
}[] = [
  {
    key: 'analysis',
    title: 'Job ad analysis',
    desc: 'What the role is really about and what they expect.',
    emptyText: 'Get a short summary, the key requirements and anything worth noting.',
    loadingText: 'Reading the job description…',
  },
  {
    key: 'skills',
    title: 'Skills match',
    desc: 'Your CV compared with what this job asks for.',
    emptyText: 'Get a match score, matched and missing skills, and what to highlight in your CV.',
    loadingText: 'Comparing your CV with the job ad…',
  },
  {
    key: 'questions',
    title: 'Likely interview questions',
    desc: 'Questions to prepare for, based on the ad and your gaps.',
    emptyText: 'Get 5 questions this interviewer is likely to ask.',
    loadingText: 'Drafting questions…',
  },
]

const BUTTON_LABEL: Record<BlockState, string> = {
  empty: 'Generate',
  loading: 'Generating…',
  error: 'Try again',
  done: 'Regenerate',
}

function Spinner() {
  return (
    <svg
      className="animate-spin motion-reduce:animate-none"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M21 12a9 9 0 1 1-9-9" />
    </svg>
  )
}

function SubHeading({ children }: { children: ReactNode }) {
  return <h4 className="text-[13px] leading-[18px] font-semibold text-ink-muted">{children}</h4>
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="flex list-disc flex-col gap-1 pl-5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function Analysis() {
  return (
    <div className="flex flex-col gap-4 text-sm leading-[22px]">
      <p>
        Mid-to-senior frontend role building the operator dashboard for a fleet of warehouse robots.
        Small team, high ownership, lots of real-time data.
      </p>
      <div className="flex flex-col gap-2">
        <SubHeading>Key requirements</SubHeading>
        <BulletList
          items={[
            '4+ years with React and TypeScript',
            'Real-time data over WebSockets',
            '3D visualisation in the browser (Three.js / WebGL)',
            'Close work with hardware and design teams',
          ]}
        />
      </div>
      <div className="flex flex-col gap-2">
        <SubHeading>Worth noting</SubHeading>
        <BulletList
          items={[
            'Hybrid, 2 office days per week',
            'No salary range in the ad — ask in the first call',
          ]}
        />
      </div>
    </div>
  )
}

const MATCHED = ['React', 'TypeScript', 'CSS', 'REST APIs', 'Git']
const MISSING = ['WebSockets', 'Three.js', 'WebGL']
const HIGHLIGHTS = [
  'Your design-system work at Brightwave Studio — this team builds one shared UI for operators.',
  "Any live or frequently updating data you've handled; the ad leads with real-time views.",
  'REST API integration in your current role — move it into the first bullet.',
  'Close work with designers; the ad asks for collaboration with design and hardware.',
]

function Skills() {
  const total = MATCHED.length + MISSING.length
  const percent = Math.round((MATCHED.length / total) * 100)
  const tag =
    'inline-flex h-7 items-center gap-1.5 rounded-sm px-2.5 text-[13px] leading-[18px] font-medium'

  return (
    <div className="flex flex-col gap-6 text-sm leading-[22px]">
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-baseline gap-3">
          <span className="text-3xl font-semibold tabular-nums">{percent}%</span>
          <span className="text-sm font-medium">
            match · {MATCHED.length} of {total} required skills found in your CV
          </span>
        </div>
        <div
          role="img"
          aria-label={`${percent}% match`}
          className="h-1.5 overflow-hidden rounded-[3px] bg-muted"
        >
          <div className="h-full bg-ink" style={{ width: `${percent}%` }} />
        </div>
        <p className="text-[13px] leading-[18px] text-ink-muted">
          Compared with {SAMPLE_CV_NAME} ·{' '}
          <Link to="/cv" className={link}>
            View CV
          </Link>
        </p>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-6">
        <div className="flex flex-col gap-2">
          <SubHeading>Matched ({MATCHED.length})</SubHeading>
          <ul className="flex flex-wrap gap-2">
            {MATCHED.map((skill) => (
              <li key={skill} className={`${tag} border border-border bg-muted text-ink`}>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
                {skill}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-2">
          <SubHeading>Missing ({MISSING.length})</SubHeading>
          <ul className="flex flex-wrap gap-2">
            {MISSING.map((skill) => (
              <li
                key={skill}
                className={`${tag} border border-dashed border-border-strong bg-surface text-ink-muted`}
              >
                <span aria-hidden="true">–</span>
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <SubHeading>What to highlight in your CV for this job</SubHeading>
        <ol className="flex list-decimal flex-col gap-2 pl-5">
          {HIGHLIGHTS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </div>
    </div>
  )
}

function Questions() {
  return (
    <ol className="flex list-decimal flex-col gap-3 pl-5 text-sm leading-[22px]">
      <li>How would you render a live stream of robot positions without dropping frames?</li>
      <li>How do you structure state in a large React and TypeScript app?</li>
      <li>How would you test a component that depends on WebSocket data?</li>
      <li>Tell us about a feature you shipped with incomplete requirements.</li>
      <li>
        What's your experience with 3D rendering in the browser?{' '}
        <span className="text-ink-muted">
          — not in your CV; prepare an honest answer.
        </span>
      </li>
    </ol>
  )
}

const RESULT: Record<BlockKey, () => ReactNode> = {
  analysis: () => <Analysis />,
  skills: () => <Skills />,
  questions: () => <Questions />,
}

export default function AiAssistant() {
  const [states, setStates] = useState<Record<BlockKey, BlockState>>({
    analysis: 'empty',
    skills: 'empty',
    questions: 'empty',
  })
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => {
    const pending = timers.current
    return () => pending.forEach(clearTimeout)
  }, [])

  function generate(key: BlockKey) {
    setStates((s) => ({ ...s, [key]: 'loading' }))
    timers.current.push(setTimeout(() => setStates((s) => ({ ...s, [key]: 'done' })), 1600))
  }

  return (
    <section
      aria-labelledby="h-ai"
      className="flex min-w-0 flex-[1.3_1_440px] flex-col gap-4"
    >
      <div className="flex flex-col gap-1">
        <h2 id="h-ai" className="text-base font-semibold">
          AI assistant
        </h2>
        <p className="text-sm text-ink-muted">
          Based on the job description and{' '}
          <Link to="/cv" className={link}>
            your CV
          </Link>
          .
        </p>
      </div>

      {BLOCKS.map((block) => {
        const needsCv = block.key === 'skills' && !HAS_CV
        const state: BlockState = needsCv && states[block.key] !== 'loading' ? 'empty' : states[block.key]
        const loading = state === 'loading'

        return (
          <article
            key={block.key}
            aria-labelledby={`ai-${block.key}`}
            aria-busy={loading}
            className="flex flex-col gap-4 rounded-md border border-border bg-surface p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-w-0 flex-col gap-1">
                <h3 id={`ai-${block.key}`} className="text-[15px] leading-[22px] font-semibold">
                  {block.title}
                </h3>
                <p className="text-[13px] leading-[18px] text-ink-muted">{block.desc}</p>
              </div>
              <button
                type="button"
                disabled={loading || needsCv}
                onClick={() => generate(block.key)}
                className={`inline-flex min-h-8 items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-border-control bg-surface px-3 text-[13px] font-medium text-ink transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:bg-muted disabled:text-ink-subtle max-md:min-h-11 ${focusRing}`}
              >
                {loading && <Spinner />}
                {BUTTON_LABEL[state]}
              </button>
            </div>

            <div aria-live="polite">
              {state === 'empty' && (
                <div className="rounded-sm border border-dashed border-border-control p-4 text-sm text-ink-muted">
                  {needsCv ? 'Upload your CV first to see how it matches this job.' : block.emptyText}
                  {needsCv && (
                    <>
                      {' '}
                      <Link to="/cv" className={link}>
                        Go to CV
                      </Link>
                    </>
                  )}
                </div>
              )}

              {loading && (
                <div className="flex flex-col gap-3">
                  <p className="text-[13px] leading-[18px] text-ink-muted">{block.loadingText}</p>
                  <div className="h-3 w-[92%] animate-[pulse_1.4s_ease-in-out_infinite] rounded-[4px] bg-border motion-reduce:animate-none" />
                  <div className="h-3 w-[78%] animate-[pulse_1.4s_ease-in-out_infinite] rounded-[4px] bg-border motion-reduce:animate-none" />
                  <div className="h-3 w-[64%] animate-[pulse_1.4s_ease-in-out_infinite] rounded-[4px] bg-border motion-reduce:animate-none" />
                </div>
              )}

              {state === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-sm bg-danger-subtle p-3 text-sm text-danger-text"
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
                  <span>Couldn't generate this right now. Check your connection and try again.</span>
                </div>
              )}

              {state === 'done' && RESULT[block.key]()}
            </div>
          </article>
        )
      })}
    </section>
  )
}
