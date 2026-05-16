import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { TRIGGER_LABELS } from '@/lib/validations/situation'
import LumiLoading from '@/components/lumi/LumiLoading'
import LumiResponse from '@/components/lumi/LumiResponse'
import type { TriggerType } from '@/types/app'

type Recommendation = {
  id: string
  title: string
  description: string
  estimated_duration: string | null
  display_order: number
  action_plans: Array<{ id: string; status: string }>
}

export default async function SituationPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const supabase = await createClient()

  const { data: situation, error } = await supabase
    .from('school_situations')
    .select('id, trigger_type, description, status, created_at')
    .eq('id', id)
    .single()

  if (error || !situation) {
    notFound()
  }

  const sit = situation as {
    id: string
    trigger_type: string
    description: string
    status: string
    created_at: string
  }

  const triggerLabel =
    TRIGGER_LABELS[sit.trigger_type as TriggerType] ?? sit.trigger_type

  const formattedDate = new Date(sit.created_at).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  // Check if analysis already exists
  const { data: analysis } = await supabase
    .from('analyses')
    .select('id, lumi_response')
    .eq('situation_id', id)
    .single()

  let recommendations: Recommendation[] = []
  let explanation = ''

  if (analysis) {
    const cached = analysis as { id: string; lumi_response: string }
    try {
      const parsed = JSON.parse(cached.lumi_response) as { explanation?: string }
      explanation = parsed.explanation ?? ''
    } catch {
      explanation = ''
    }

    const { data: recs } = await supabase
      .from('recommendations')
      .select('id, title, description, estimated_duration, display_order, action_plans(id, status)')
      .eq('analysis_id', cached.id)
      .order('display_order')

    recommendations = (recs ?? []) as Recommendation[]
  }

  return (
    <main className="min-h-screen px-4 py-8 pb-24">
      <div className="mx-auto max-w-sm space-y-6">
        <div className="space-y-1">
          <span className="inline-block rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
            {triggerLabel}
          </span>
          <p className="text-xs text-muted-foreground">{formattedDate}</p>
        </div>

        <div className="rounded-lg border border-input bg-background p-4">
          <p className="text-sm leading-relaxed">{sit.description}</p>
        </div>

        {analysis ? (
          <LumiResponse explanation={explanation} recommendations={recommendations} />
        ) : (
          <LumiLoading situationId={id} />
        )}
      </div>
    </main>
  )
}
