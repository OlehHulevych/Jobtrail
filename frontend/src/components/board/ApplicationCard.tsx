import { useDraggable } from '@dnd-kit/core'
import { useEffect, useRef } from 'react'
import type { MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import type { Application, Status } from '../../types/application'

const DATE_PREFIX: Record<Status, string> = {
  Wishlist: 'Saved',
  Applied: 'Applied',
  Interview: 'Applied',
  Offer: 'Applied',
  Rejected: 'Applied',
}

const cardClass =
  'flex flex-col gap-1 rounded-md border bg-surface px-4 py-3 text-ink transition-colors'

function CardBody({ application }: { application: Application }) {
  const { company, position, status, date } = application

  return (
    <>
      <span className="text-sm font-semibold">{company}</span>
      <span className="text-sm text-ink-muted">{position}</span>
      <span className="mt-1 text-xs text-ink-subtle">
        {DATE_PREFIX[status]} {date}
      </span>
    </>
  )
}

export function ApplicationCardOverlay({ application }: { application: Application }) {
  return (
    <div className={`${cardClass} cursor-grabbing border-border-hover`}>
      <CardBody application={application} />
    </div>
  )
}

export default function ApplicationCard({ application }: { application: Application }) {
  const { id, company, position, status } = application
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({ id })

  // A drag that ends on the same card would otherwise also fire a click and open the link.
  const justDragged = useRef(false)
  useEffect(() => {
    if (isDragging) {
      justDragged.current = true
      return
    }
    const timer = setTimeout(() => {
      justDragged.current = false
    }, 0)
    return () => clearTimeout(timer)
  }, [isDragging])

  function handleClick(e: MouseEvent) {
    if (justDragged.current) e.preventDefault()
  }

  return (
    <Link
      ref={setNodeRef}
      to={`/applications/${id}`}
      aria-label={`${company}, ${position}, ${status}`}
      onClick={handleClick}
      {...attributes}
      {...listeners}
      role={undefined}
      className={`${cardClass} cursor-grab focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
        isDragging ? 'border-dashed border-border opacity-45' : 'border-border hover:border-border-hover'
      }`}
    >
      <CardBody application={application} />
    </Link>
  )
}
