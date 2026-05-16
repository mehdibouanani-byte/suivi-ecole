import Link from 'next/link'
import { TRIGGER_LABELS } from '@/lib/validations/situation'
import type { TriggerType } from '@/types/app'

type Props = {
  id: string
  triggerType: string
  description: string
  createdAt: string
  doneCount: number
  totalCount: number
}

function truncate(text: string, max: number) {
  return text.length > max ? text.slice(0, max) + '…' : text
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function SituationCard({
  id,
  triggerType,
  description,
  createdAt,
  doneCount,
  totalCount,
}: Props) {
  const triggerLabel = TRIGGER_LABELS[triggerType as TriggerType] ?? triggerType

  return (
    <Link href={`/situation/${id}`} className="block">
      <div className="rounded-lg border border-input bg-background p-4 space-y-2 hover:bg-accent transition-colors active:scale-[0.99]">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-block rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {triggerLabel}
          </span>
          <span className="shrink-0 text-xs text-muted-foreground">
            {formatDate(createdAt)}
          </span>
        </div>

        <p className="text-sm text-foreground leading-relaxed">
          {truncate(description, 100)}
        </p>

        {totalCount > 0 && (
          <p className="text-xs text-muted-foreground">
            {doneCount} / {totalCount} action{totalCount > 1 ? 's' : ''} faite{doneCount > 1 ? 's' : ''}
          </p>
        )}
      </div>
    </Link>
  )
}
