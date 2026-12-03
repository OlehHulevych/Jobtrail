import type { ReactNode } from 'react'
import type { CvReview } from '../../types/cv'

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
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  )
}

export default function CvAnalysisResult({ review }: { review: CvReview }) {
  return (
    <>
      <Panel id="h-sum">
        <h2 id="h-sum" className="text-base font-semibold">
          Summary
        </h2>
        <p className="text-sm leading-[22px]">{review.summary}</p>
      </Panel>

      <Panel id="h-skl">
        <div className="flex items-baseline justify-between gap-2">
          <h2 id="h-skl" className="text-base font-semibold">
            Detected skills
          </h2>
          <span className="text-[13px] leading-[18px] text-ink-muted">{review.skills.length} skills</span>
        </div>
        <ul className="flex flex-wrap gap-2">
          {review.skills.map((skill) => (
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
          {review.experience.map((x, i) => (
            <li
              key={i}
              className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1 border-t border-border py-3"
            >
              <span className="text-sm font-semibold">
                {[x.role, x.company].filter(Boolean).join(' · ')}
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
          <BulletList items={review.strengths} />
        </Panel>
        <Panel id="h-gap">
          <h2 id="h-gap" className="text-base font-semibold">
            Gaps &amp; suggested improvements
          </h2>
          <BulletList items={review.gaps} />
        </Panel>
      </div>
    </>
  )
}
