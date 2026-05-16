import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { TRIGGER_LABELS } from '@/lib/validations/situation'
import { Button } from '@/components/ui/button'
import type { TriggerType } from '@/types/app'

function truncate(text: string, max: number) {
  return text.length > max ? text.slice(0, max) + '…' : text
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })
}

type Situation = {
  id: string
  trigger_type: string
  description: string
  created_at: string
}

type ActionPlan = {
  id: string
  situation_id: string
  recommendations: Array<{ title: string }> | null
}

export default async function HomePage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: children, error: childError } = await supabase
    .from('children')
    .select('id, first_name')
    .eq('user_id', user!.id)
    .limit(1)

  if (childError) {
    console.error('[home] Erreur Supabase children:', childError)
  }

  const child = (children as Array<{ id: string; first_name: string }> | null)?.[0] ?? null
  const firstName = child?.first_name ?? ''

  let situations: Situation[] = []
  if (child) {
    const { data, error } = await supabase
      .from('school_situations')
      .select('id, trigger_type, description, created_at')
      .eq('child_id', child.id)
      .order('created_at', { ascending: false })
      .limit(5)

    if (error) {
      console.error('[home] Erreur Supabase school_situations:', error)
    } else {
      situations = (data as Situation[]) ?? []
    }
  }

  let todoPlans: ActionPlan[] = []
  if (situations.length > 0) {
    const situationIds = situations.map((s) => s.id)
    const { data, error } = await supabase
      .from('action_plans')
      .select('id, situation_id, recommendations(title)')
      .in('situation_id', situationIds)
      .eq('status', 'todo')

    if (error) {
      console.error('[home] Erreur Supabase action_plans:', error)
    } else {
      todoPlans = (data as ActionPlan[]) ?? []
    }
  }

  const hasSituations = situations.length > 0
  const lastSituation = hasSituations ? situations[0] : null

  return (
    <main className="min-h-screen px-4 pt-8 pb-24">
      <div className="mx-auto max-w-sm space-y-6">
        {!hasSituations ? (
          <>
            <div className="space-y-2">
              <h1 className="text-xl font-semibold">
                {firstName
                  ? `Bonjour ! Prêt à parler de la scolarité de ${firstName} ?`
                  : 'Bonjour ! Prêt à parler de la scolarité de votre enfant ?'}
              </h1>
            </div>

            <div className="rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">
              Décrivez une situation, Lumi vous explique et vous propose quoi faire.
            </div>

            <Button asChild className="w-full">
              <Link href="/situation/new/trigger">+ Nouvelle situation</Link>
            </Button>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-semibold">
                {firstName ? `Bonjour, ${firstName}` : 'Bonjour'}
              </h1>
              <Button asChild size="sm">
                <Link href="/situation/new/trigger">+ Nouvelle situation</Link>
              </Button>
            </div>

            {lastSituation && (
              <Link href={`/situation/${lastSituation.id}`} className="block">
                <div className="rounded-lg border border-input bg-background p-4 space-y-2 hover:bg-accent transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="inline-block rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                      {TRIGGER_LABELS[lastSituation.trigger_type as TriggerType] ??
                        lastSituation.trigger_type}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {formatDate(lastSituation.created_at)}
                    </span>
                  </div>
                  <p className="text-sm text-foreground">
                    {truncate(lastSituation.description, 80)}
                  </p>
                </div>
              </Link>
            )}

            {todoPlans.length > 0 && (
              <div className="space-y-2">
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Actions en cours
                </h2>
                <div className="space-y-2">
                  {todoPlans.map((plan) => (
                    <div
                      key={plan.id}
                      className="flex items-center gap-3 rounded-lg border border-input bg-background p-3"
                    >
                      <div className="h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                      <p className="text-sm">{plan.recommendations?.[0]?.title ?? 'Action à faire'}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <Link
              href="/history"
              className="block text-center text-sm text-muted-foreground underline underline-offset-4"
            >
              Voir tout l&rsquo;historique
            </Link>
          </>
        )}
      </div>
    </main>
  )
}
