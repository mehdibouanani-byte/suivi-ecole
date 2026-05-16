import Link from 'next/link'
import ActionCard from '@/components/action/ActionCard'

type Recommendation = {
  id: string
  title: string
  description: string
  estimated_duration: string | null
  display_order: number
  action_plans: Array<{ id: string; status: string }>
}

type Props = {
  explanation: string
  recommendations: Recommendation[]
}

export default function LumiResponse({ explanation, recommendations }: Props) {
  return (
    <div className="space-y-5">
      <div className="rounded-lg bg-muted/40 border border-border p-4">
        <p className="text-sm leading-relaxed text-foreground">{explanation}</p>
      </div>

      {recommendations.length > 0 && (
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Actions proposées
          </p>
          {recommendations.map((rec) => {
            const plan = rec.action_plans[0]
            return (
              <ActionCard
                key={rec.id}
                actionPlanId={plan?.id ?? ''}
                title={rec.title}
                description={rec.description}
                estimatedDuration={rec.estimated_duration ?? ''}
                initialStatus={(plan?.status ?? 'todo') as 'todo' | 'done'}
              />
            )
          })}
        </div>
      )}

      <div className="pt-2 space-y-3">
        <div className="rounded-lg border border-dashed border-border p-3 text-center">
          <p className="text-xs text-muted-foreground">
            Poser une question à Lumi — bientôt disponible
          </p>
        </div>
        <Link
          href="/home"
          className="block text-center text-sm font-medium text-muted-foreground underline underline-offset-4"
        >
          Retour à l&apos;accueil
        </Link>
      </div>
    </div>
  )
}
