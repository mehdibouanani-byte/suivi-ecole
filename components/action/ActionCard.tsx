'use client'

import { useState } from 'react'
import { CheckCircle2, Circle, Clock } from 'lucide-react'

type Props = {
  actionPlanId: string
  title: string
  description: string
  estimatedDuration: string
  initialStatus: 'todo' | 'done'
}

export default function ActionCard({
  actionPlanId,
  title,
  description,
  estimatedDuration,
  initialStatus,
}: Props) {
  const [status, setStatus] = useState<'todo' | 'done'>(initialStatus)
  const [pending, setPending] = useState(false)

  async function toggleStatus() {
    if (pending || !actionPlanId) return

    const next = status === 'todo' ? 'done' : 'todo'
    setStatus(next)
    setPending(true)

    try {
      const res = await fetch(`/api/action-plans/${actionPlanId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: next }),
      })
      if (!res.ok) {
        console.error('[ActionCard] Erreur PATCH:', res.status)
        setStatus(status)
      }
    } catch (err) {
      console.error('[ActionCard] Erreur réseau:', err)
      setStatus(status)
    } finally {
      setPending(false)
    }
  }

  const isDone = status === 'done'

  return (
    <button
      type="button"
      onClick={toggleStatus}
      disabled={pending}
      className={`w-full rounded-lg border p-4 text-left transition-colors ${
        isDone
          ? 'border-border bg-muted/50 opacity-70'
          : 'border-border bg-background hover:bg-muted/30'
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 shrink-0 text-foreground">
          {isDone ? (
            <CheckCircle2 className="h-5 w-5 text-green-600" />
          ) : (
            <Circle className="h-5 w-5 text-muted-foreground" />
          )}
        </div>
        <div className="min-w-0 space-y-1">
          <p className={`text-sm font-medium leading-tight ${isDone ? 'line-through text-muted-foreground' : ''}`}>
            {title}
          </p>
          <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
          {estimatedDuration && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              <span>{estimatedDuration}</span>
            </div>
          )}
        </div>
      </div>
    </button>
  )
}
