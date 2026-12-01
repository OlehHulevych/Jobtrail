import { useDroppable } from '@dnd-kit/core'
import type { Application, Status } from '../../types/application'
import ApplicationCard from './ApplicationCard'

interface BoardColumnProps {
  status: Status
  applications: Application[]
  isLoading: boolean
  skeletonCount: number
}

export default function BoardColumn({
  status,
  applications,
  isLoading,
  skeletonCount,
}: BoardColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: status })

  return (
    <section
      ref={setNodeRef}
      aria-label={status}
      className={`flex min-h-120 flex-col gap-2 rounded-md border border-dashed p-2 transition-colors ${
        isOver ? 'border-accent bg-accent-subtle' : 'border-transparent'
      }`}
    >
      <div className="flex items-center gap-2 px-2 pt-1 pb-2">
        <h2 className="text-sm font-semibold">{status}</h2>
        <span className="inline-flex h-5 min-w-6 items-center justify-center rounded-full bg-muted px-2 text-xs font-medium text-ink-muted">
          {isLoading ? '–' : applications.length}
        </span>
      </div>

      {isLoading &&
        Array.from({ length: skeletonCount }, (_, i) => (
          <div
            key={i}
            aria-hidden="true"
            className="flex flex-col gap-2 rounded-md border border-border bg-surface p-4"
          >
            <div className="h-3 w-3/5 animate-[pulse_1.4s_ease-in-out_infinite] rounded-[4px] bg-border motion-reduce:animate-none" />
            <div className="h-3 w-[85%] animate-[pulse_1.4s_ease-in-out_infinite] rounded-[4px] bg-border motion-reduce:animate-none" />
            <div className="h-2.5 w-2/5 animate-[pulse_1.4s_ease-in-out_infinite] rounded-[4px] bg-border motion-reduce:animate-none" />
          </div>
        ))}

      {!isLoading &&
        applications.map((application) => (
          <ApplicationCard key={application.id} application={application} />
        ))}

      {!isLoading && applications.length === 0 && (
        <div className="flex min-h-22 items-center justify-center rounded-md border border-dashed border-border-control p-2 text-center text-[13px] leading-[18px] text-ink-subtle">
          Drag a card here
        </div>
      )}
    </section>
  )
}
