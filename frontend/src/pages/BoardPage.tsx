import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core'
import { useState } from 'react'
import AddApplicationModal from '../components/board/AddApplicationModal'
import type { NewApplication } from '../components/board/AddApplicationModal'
import { ApplicationCardOverlay } from '../components/board/ApplicationCard'
import BoardColumn from '../components/board/BoardColumn'
import { sampleApplications } from '../data/sampleApplications'
import { STATUSES } from '../types/application'
import type { Status } from '../types/application'

const SKELETON_COUNTS = [2, 3, 2, 1, 1]

function isStatus(value: unknown): value is Status {
  return STATUSES.some((s) => s === value)
}

function today() {
  return new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function PlusIcon() {
  return (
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
  )
}

const primaryButton =
  'inline-flex min-h-10 items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-accent px-4 text-sm font-medium text-on-accent transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent max-md:min-h-11'

export default function BoardPage() {
  const [applications, setApplications] = useState(sampleApplications)
  const [modalOpen, setModalOpen] = useState(false)
  const [activeId, setActiveId] = useState<number | null>(null)
  const activeApplication = applications.find((a) => a.id === activeId)

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } }),
    useSensor(KeyboardSensor, { keyboardCodes: { start: ['Space'], cancel: ['Escape'], end: ['Space'] } }),
  )

  function handleAdd(data: NewApplication) {
    setApplications((current) => [{ id: Date.now(), ...data, date: today() }, ...current])
    setModalOpen(false)
  }

  function handleDragStart(event: DragStartEvent) {
    setActiveId(Number(event.active.id))
  }

  function handleDragEnd(event: DragEndEvent) {
    const id = Number(event.active.id)
    const target = event.over?.id
    setActiveId(null)
    if (!isStatus(target)) return
    setApplications((current) =>
      current.map((a) =>
        a.id === id && a.status !== target ? { ...a, status: target, date: today() } : a,
      ),
    )
  }
  const isLoading = false
  const isEmpty = !isLoading && applications.length === 0

  const subtitle = isLoading
    ? 'Loading applications…'
    : isEmpty
      ? 'Nothing tracked yet'
      : `${applications.length} applications`

  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold">Board</h1>
          <p className="text-sm text-ink-muted">{subtitle}</p>
        </div>
        {!isEmpty && (
          <button type="button" className={primaryButton} onClick={() => setModalOpen(true)}>
            <PlusIcon />
            Add application
          </button>
        )}
      </header>

      {isEmpty ? (
        <section className="flex flex-1 items-center justify-center rounded-md border border-dashed border-border-control bg-surface px-4 py-16">
          <div className="flex max-w-100 flex-col items-center gap-4 text-center">
            <h2 className="text-xl font-semibold">No applications yet</h2>
            <p className="text-sm text-ink-muted">
              Add a job you're interested in. You can move it across stages as you apply,
              interview and hear back.
            </p>
            <button type="button" className={primaryButton} onClick={() => setModalOpen(true)}>
              <PlusIcon />
              Add your first application
            </button>
          </div>
        </section>
      ) : (
        <>
          <DndContext
            sensors={sensors}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDragCancel={() => setActiveId(null)}
          >
            <div className="-mx-2 overflow-x-auto pb-2">
              <div
                aria-busy={isLoading}
                className="grid min-w-285 grid-cols-[repeat(5,minmax(220px,1fr))] gap-2"
              >
                {STATUSES.map((status, i) => (
                  <BoardColumn
                    key={status}
                    status={status}
                    applications={applications.filter((a) => a.status === status)}
                    isLoading={isLoading}
                    skeletonCount={SKELETON_COUNTS[i]}
                  />
                ))}
              </div>
            </div>
            <DragOverlay>
              {activeApplication && <ApplicationCardOverlay application={activeApplication} />}
            </DragOverlay>
          </DndContext>
          <p className="text-xs text-ink-subtle">
            Drag cards between columns to change status. Open a card to edit it or change status
            from the detail page.
          </p>
        </>
      )}
      {modalOpen && (
        <AddApplicationModal onClose={() => setModalOpen(false)} onAdd={handleAdd} />
      )}
    </>
  )
}
