import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

const VALID_STATUSES = ['todo', 'done'] as const
type ActionStatus = (typeof VALID_STATUSES)[number]

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  const supabase = await createClient()

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()
  if (authError || !user) {
    return NextResponse.json(
      { data: null, error: { code: 'UNAUTHORIZED', message: 'Non authentifié' } },
      { status: 401 }
    )
  }

  let status: ActionStatus
  try {
    const body = await request.json() as Record<string, unknown>
    if (!body.status || !VALID_STATUSES.includes(body.status as ActionStatus)) {
      return NextResponse.json(
        { data: null, error: { code: 'BAD_REQUEST', message: 'status doit être "todo" ou "done"' } },
        { status: 400 }
      )
    }
    status = body.status as ActionStatus
  } catch {
    return NextResponse.json(
      { data: null, error: { code: 'BAD_REQUEST', message: 'Corps de requête invalide' } },
      { status: 400 }
    )
  }

  const { data, error } = await supabase
    .from('action_plans')
    .update({ status })
    .eq('id', id)
    .select('id, status')
    .single()

  if (error || !data) {
    console.error('[action-plans PATCH] Erreur UPDATE:', error)
    return NextResponse.json(
      { data: null, error: { code: 'NOT_FOUND', message: 'Plan d\'action introuvable' } },
      { status: 404 }
    )
  }

  return NextResponse.json({ data, error: null })
}
