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
import { useEffect, useRef, useState } from 'react'
import { changeApplicationStatus, createApplication, listApplications } from '../api/applications'
import { errorMessage } from '../api/errors'
import AddApplicationModal from '../components/board/AddApplicationModal'
import type { NewApplication } from '../components/board/AddApplicationModal'
import { ApplicationCardOverlay } from '../components/board/ApplicationCard'
import BoardColumn from '../components/board/BoardColumn'
import { STATUSES } from '../types/application'
import type { Application, Status } from '../types/application'

const SKELETON_COUNTS = [2, 3, 2, 1, 1]

function isStatus(value: unknown): value is Status {
  return STATUSES.some((s) => s === value)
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
  const [applications, setApplications] = useState<Application[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadFailed, setLoadFailed] = useState(false)
  const [error, setError] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)
  const activeApplication = applications.find((a) => a.id === activeId)
  // Cards with a status change still on its way to the backend.
  const moving = useRef(new Set<string>())

  useEffect(() => {
    let ignore = false
    listApplications()
      .then((loaded) => {
        if (!ignore) setApplications(loaded)
      })
      .catch((e) => {
        if (ignore) return
        setLoadFailed(true)
        setError(errorMessage(e, "We couldn't load your applications. Please refresh the page."))
      })
      .finally(() => {
        if (!ignore) setIsLoading(false)
      })
    return () => {
      ignore = true
    }
  }, [])

  function replace(next: Application) {
    setApplications((current) => current.map((a) => (a.id === next.id ? next : a)))
  }

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } }),
    useSensor(KeyboardSensor, { keyboardCodes: { start: ['Space'], cancel: ['Escape'], end: ['Space'] } }),
  )

  async function handleAdd({ status, ...data }: NewApplication) {
    setError('')
    let created = await createApplication(data)
    // New applications start as Wishlist, so "Applied" takes a second request.
    if (status === 'Applied') {
      try {
        created = await changeApplicationStatus(created.id, status)
      } catch (e) {
        setError(errorMessage(e, `${created.company} was added to Wishlist, but not marked Applied.`))
      }
    }
    setApplications((current) => [created, ...current])
    setModalOpen(false)
  }

  function handleDragStart(event: DragStartEvent) {
    setActiveId(String(event.active.id))
  }

  async function handleDragEnd(event: DragEndEvent) {
    const id = String(event.active.id)
    const target = event.over?.id
    setActiveId(null)
    const previous = applications.find((a) => a.id === id)
    if (!isStatus(target) || !previous || previous.status === target) return
    if (moving.current.has(id)) return

    moving.current.add(id)
    setError('')
    replace({ ...previous, status: target })
    try {
      replace(await changeApplicationStatus(id, target))
    } catch (e) {
      replace(previous)
      setError(errorMessage(e, `We couldn't move ${previous.company}. Please try again.`))
    } finally {
      moving.current.delete(id)
    }
  }
  const isEmpty = !isLoading && !loadFailed && applications.length === 0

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

      {error && (
        <div role="alert" className="rounded-md bg-danger-subtle p-4 text-sm text-danger-text">
          {error}
        </div>
      )}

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
