import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import SituationCard from '@/components/situation/SituationCard'
import { Button } from '@/components/ui/button'

type Situation = {
  id: string
  trigger_type: string
  description: string
  created_at: string
}

type ActionPlanRow = {
  situation_id: string
  status: string
}

export default async function HistoryPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: children, error: childError } = await supabase
    .from('children')
    .select('id')
    .eq('user_id', user!.id)
    .limit(1)

  if (childError) {
    console.error('[history] Erreur children:', childError)
  }

  const child = (children as Array<{ id: string }> | null)?.[0] ?? null

  let situations: Situation[] = []
  if (child) {
    const { data, error } = await supabase
      .from('school_situations')
      .select('id, trigger_type, description, created_at')
      .eq('child_id', child.id)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('[history] Erreur school_situations:', error)
    } else {
      situations = (data as Situation[]) ?? []
    }
  }

  type PlanCounts = Record<string, { done: number; total: number }>
  const planCounts: PlanCounts = {}

  if (situations.length > 0) {
    const situationIds = situations.map((s) => s.id)
    const { data: plans, error: plansError } = await supabase
      .from('action_plans')
      .select('situation_id, status')
      .in('situation_id', situationIds)

    if (plansError) {
      console.error('[history] Erreur action_plans:', plansError)
    } else {
      for (const plan of (plans as ActionPlanRow[]) ?? []) {
        if (!planCounts[plan.situation_id]) {
          planCounts[plan.situation_id] = { done: 0, total: 0 }
        }
        planCounts[plan.situation_id].total++
        if (plan.status === 'done') {
          planCounts[plan.situation_id].done++
        }
      }
    }
  }

  return (
    <main className="min-h-screen px-4 pt-8 pb-24">
      <div className="mx-auto max-w-sm space-y-6">
        <h1 className="text-xl font-semibold">Historique</h1>

        {situations.length === 0 ? (
          <div className="space-y-4">
            <div className="rounded-lg border border-dashed border-border p-6 text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                Vous n&apos;avez pas encore de situation. Créez-en une pour que Lumi vous aide.
              </p>
            </div>
            <Button asChild className="w-full">
              <Link href="/situation/new/trigger">+ Nouvelle situation</Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {situations.map((sit) => {
              const counts = planCounts[sit.id] ?? { done: 0, total: 0 }
              return (
                <SituationCard
                  key={sit.id}
                  id={sit.id}
                  triggerType={sit.trigger_type}
                  description={sit.description}
                  createdAt={sit.created_at}
                  doneCount={counts.done}
                  totalCount={counts.total}
                />
              )
            })}
          </div>
        )}
      </div>
    </main>
  )
}
