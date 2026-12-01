import type { ReactNode } from 'react'

const SKILLS = [
  'React',
  'TypeScript',
  'JavaScript',
  'Next.js',
  'HTML',
  'CSS',
  'Tailwind CSS',
  'Storybook',
  'Design systems',
  'Accessibility',
  'REST APIs',
  'GraphQL',
  'Git',
  'Figma',
]

const EXPERIENCE = [
  {
    role: 'Senior Frontend Developer',
    company: 'Brightwave Studio',
    years: '2023 – now',
    note: 'Led the move of the component library to TypeScript and Storybook, used across four products.',
  },
  {
    role: 'Frontend Developer',
    company: 'Paperclip Apps',
    years: '2021 – 2023',
    note: 'Built the document editor UI and its REST API integration.',
  },
  {
    role: 'Junior Web Developer',
    company: 'Northgate Agency',
    years: '2020 – 2021',
    note: 'Shipped marketing sites and booking flows for client projects.',
  },
]

const STRENGTHS = [
  'Current, in-demand stack: React, TypeScript, Next.js',
  'Design-system work, which few frontend CVs show',
  'Clear one-page layout, newest role first',
]

const GAPS = [
  'Most bullets describe tasks, not results — add numbers (users, load time, conversion).',
  'Testing is barely mentioned; add Jest or Playwright work if you have it.',
  "No real-time or data-heavy work — common in the jobs you're tracking.",
  'Add links to your portfolio and GitHub.',
]

function Panel({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section
      aria-labelledby={id}
      className="flex flex-col gap-3 rounded-md border border-border bg-surface p-6"
    >
      {children}
    </section>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="flex list-disc flex-col gap-2 pl-5 text-sm leading-[22px]">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default function CvAnalysisResult() {
  return (
    <>
      <Panel id="h-sum">
        <h2 id="h-sum" className="text-base font-semibold">
          Summary
        </h2>
        <p className="text-sm leading-[22px]">
          Frontend developer with about 5 years of React and TypeScript, focused on UI quality,
          design systems and accessible interfaces. Most recent work is on SaaS products for small
          teams.
        </p>
      </Panel>

      <Panel id="h-skl">
        <div className="flex items-baseline justify-between gap-2">
          <h2 id="h-skl" className="text-base font-semibold">
            Detected skills
          </h2>
          <span className="text-[13px] leading-[18px] text-ink-muted">{SKILLS.length} skills</span>
        </div>
        <ul className="flex flex-wrap gap-2">
          {SKILLS.map((skill) => (
            <li
              key={skill}
              className="inline-flex h-7 items-center rounded-sm border border-border bg-muted px-2.5 text-[13px] leading-[18px] font-medium text-ink"
            >
              {skill}
            </li>
          ))}
        </ul>
      </Panel>

      <Panel id="h-exp">
        <h2 id="h-exp" className="text-base font-semibold">
          Experience highlights
        </h2>
        <ul className="flex flex-col">
          {EXPERIENCE.map((x) => (
            <li
              key={x.role}
              className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1 border-t border-border py-3"
            >
              <span className="text-sm font-semibold">
                {x.role} · {x.company}
              </span>
              <span className="text-[13px] leading-5 text-ink-muted tabular-nums">{x.years}</span>
              <span className="col-span-full text-sm text-ink-muted">{x.note}</span>
            </li>
          ))}
        </ul>
      </Panel>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4">
        <Panel id="h-str">
          <h2 id="h-str" className="text-base font-semibold">
            Strengths
          </h2>
          <BulletList items={STRENGTHS} />
        </Panel>
        <Panel id="h-gap">
          <h2 id="h-gap" className="text-base font-semibold">
            Gaps &amp; suggested improvements
          </h2>
          <BulletList items={GAPS} />
        </Panel>
      </div>
    </>
  )
}
