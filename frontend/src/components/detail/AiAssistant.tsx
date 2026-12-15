import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { getCv } from '../../api/cv'
import { errorMessage } from '../../api/errors'
import { generateInterviewQuestions } from '../../api/interviewQuestions'
import type { InterviewQuestion } from '../../api/interviewQuestions'
import { analyseJob } from '../../api/jobAnalysis'
import type { JobAnalysis } from '../../api/jobAnalysis'
import { analyseMatch, getMatch } from '../../api/matches'
import type { CvMatch } from '../../api/matches'
import type { StoredCv } from '../../types/cv'

type BlockKey = 'analysis' | 'skills' | 'questions'
type BlockState = 'empty' | 'loading' | 'error' | 'done'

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

const SENIORITY_LABEL: Record<NonNullable<JobAnalysis['seniority']>, string> = {
  JUNIOR: 'Junior',
  MID: 'Mid-level',
  SENIOR: 'Senior',
  LEAD: 'Lead',
}

function Analysis({ analysis }: { analysis: JobAnalysis }) {
  const sections = [
    { title: 'Key requirements', items: analysis.requiredSkills ?? [] },
    { title: 'Responsibilities', items: analysis.responsibilities ?? [] },
    { title: 'Nice to have', items: analysis.niceToHaveSkills ?? [] },
    { title: 'Worth noting', items: analysis.redFlags ?? [] },
  ]

  return (
    <div className="flex flex-col gap-4 text-sm leading-[22px]">
      {analysis.seniority && (
        <p className="text-[13px] leading-[18px] text-ink-muted">
          Seniority: {SENIORITY_LABEL[analysis.seniority]}
        </p>
      )}
      <p>{analysis.summary}</p>
      {sections
        .filter((section) => section.items.length > 0)
        .map((section) => (
          <div key={section.title} className="flex flex-col gap-2">
            <SubHeading>{section.title}</SubHeading>
            <BulletList items={section.items} />
          </div>
        ))}
    </div>
  )
}

function Skills({ match, cvName }: { match: CvMatch; cvName: string }) {
  const matched = match.matchedSkills ?? []
  const missing = match.missingSkills ?? []
  const highlights = match.suggestions ?? []
  const total = matched.length + missing.length
  const percent = match.matchScore
  const tag =
    'inline-flex h-7 items-center gap-1.5 rounded-sm px-2.5 text-[13px] leading-[18px] font-medium'

  return (
    <div className="flex flex-col gap-6 text-sm leading-[22px]">
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-baseline gap-3">
          <span className="text-3xl font-semibold tabular-nums">{percent}%</span>
          <span className="text-sm font-medium">
            match · {matched.length} of {total} skills found in your CV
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
          Compared with {cvName} ·{' '}
          <Link to="/cv" className={link}>
            View CV
          </Link>
        </p>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-6">
        <div className="flex flex-col gap-2">
          <SubHeading>Matched ({matched.length})</SubHeading>
          <ul className="flex flex-wrap gap-2">
            {matched.map((skill) => (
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
          <SubHeading>Missing ({missing.length})</SubHeading>
          <ul className="flex flex-wrap gap-2">
            {missing.map((skill) => (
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

      {highlights.length > 0 && (
        <div className="flex flex-col gap-2">
          <SubHeading>What to highlight in your CV for this job</SubHeading>
          <ol className="flex list-decimal flex-col gap-2 pl-5">
            {highlights.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  )
}

const CATEGORY_LABEL: Record<InterviewQuestion['category'], string> = {
  TECHNICAL: 'Technical',
  EXPERIENCE: 'Experience',
  GENERAL: 'General',
}

function Questions({ questions }: { questions: InterviewQuestion[] }) {
  return (
    <ol className="flex list-decimal flex-col gap-3 pl-5 text-sm leading-[22px]">
      {questions.map((item, i) => (
        <li key={i}>
          {item.question}{' '}
          <span className="text-ink-muted">— {CATEGORY_LABEL[item.category]}</span>
        </li>
      ))}
    </ol>
  )
}

interface AiAssistantProps {
  applicationId: string
  hasDescription: boolean
}

export default function AiAssistant({ applicationId, hasDescription }: AiAssistantProps) {
  const [states, setStates] = useState<Record<BlockKey, BlockState>>({
    analysis: 'empty',
    skills: 'empty',
    questions: 'empty',
  })
  // undefined while loading, null when there is no CV.
  const [cv, setCv] = useState<StoredCv | null | undefined>(undefined)
  const [match, setMatch] = useState<CvMatch | null>(null)
  const [skillsError, setSkillsError] = useState('')
  const [analysis, setAnalysis] = useState<JobAnalysis | null>(null)
  const [analysisError, setAnalysisError] = useState('')
  const [questions, setQuestions] = useState<InterviewQuestion[]>([])
  const [questionsError, setQuestionsError] = useState('')

  useEffect(() => {
    let ignore = false
    async function load() {
      const stored = await getCv()
      const saved = stored ? await getMatch(applicationId, stored.id) : null
      if (ignore) return
      setCv(stored)
      setMatch(saved)
      if (saved) setStates((s) => ({ ...s, skills: 'done' }))
    }
    load().catch((e) => {
      if (ignore) return
      setSkillsError(errorMessage(e, "Couldn't load your skills match. Please refresh the page."))
      setStates((s) => ({ ...s, skills: 'error' }))
    })
    return () => {
      ignore = true
    }
  }, [applicationId])

  async function generateMatch(cvId: string) {
    setStates((s) => ({ ...s, skills: 'loading' }))
    try {
      setMatch(await analyseMatch(applicationId, cvId))
      setStates((s) => ({ ...s, skills: 'done' }))
    } catch (e) {
      setSkillsError(
        errorMessage(e, "Couldn't generate this right now. Check your connection and try again."),
      )
      setStates((s) => ({ ...s, skills: 'error' }))
    }
  }

  async function generateAnalysis() {
    setStates((s) => ({ ...s, analysis: 'loading' }))
    try {
      setAnalysis(await analyseJob(applicationId))
      setStates((s) => ({ ...s, analysis: 'done' }))
    } catch (e) {
      setAnalysisError(
        errorMessage(e, "Couldn't generate this right now. Check your connection and try again."),
      )
      setStates((s) => ({ ...s, analysis: 'error' }))
    }
  }

  async function generateQuestions() {
    setStates((s) => ({ ...s, questions: 'loading' }))
    try {
      setQuestions(await generateInterviewQuestions(applicationId))
      setStates((s) => ({ ...s, questions: 'done' }))
    } catch (e) {
      setQuestionsError(
        errorMessage(e, "Couldn't generate this right now. Check your connection and try again."),
      )
      setStates((s) => ({ ...s, questions: 'error' }))
    }
  }

  function generate(key: BlockKey) {
    if (key === 'skills') {
      if (cv) generateMatch(cv.id)
      return
    }
    if (key === 'analysis') generateAnalysis()
    else generateQuestions()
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
        const isSkills = block.key === 'skills'
        const needsCv = isSkills && cv === null
        const needsDescription = (isSkills && !!cv && !hasDescription) || (block.key !== 'skills' && !hasDescription)
        const state = states[block.key]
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
                disabled={loading || (isSkills && (!cv || !hasDescription)) || (block.key !== 'skills' && !hasDescription)}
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
                  {needsCv
                    ? 'Upload your CV first to see how it matches this job.'
                    : needsDescription
                      ? isSkills
                        ? 'Add the job description and save it to see how your CV matches.'
                        : 'Add the job description and save it to generate this.'
                      : block.emptyText}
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
                  <span>
                    {isSkills
                      ? skillsError
                      : block.key === 'analysis'
                        ? analysisError
                        : questionsError}
                  </span>
                </div>
              )}

              {state === 'done' &&
                (block.key === 'questions' ? (
                  <Questions questions={questions} />
                ) : block.key === 'analysis' ? (
                  analysis && <Analysis analysis={analysis} />
                ) : (
                  match && cv && <Skills match={match} cvName={cv.originalName} />
                ))}
            </div>
          </article>
        )
      })}
    </section>
  )
}
