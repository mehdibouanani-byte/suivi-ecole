import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { generateLumiAnalysis } from '@/lib/anthropic/lumi'

const MODEL_VERSION = 'claude-sonnet-4-20250514'

export async function POST(request: Request) {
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

  let situationId: string
  try {
    const body = await request.json() as Record<string, unknown>
    if (!body.situationId || typeof body.situationId !== 'string') {
      return NextResponse.json(
        { data: null, error: { code: 'BAD_REQUEST', message: 'situationId requis' } },
        { status: 400 }
      )
    }
    situationId = body.situationId
  } catch {
    return NextResponse.json(
      { data: null, error: { code: 'BAD_REQUEST', message: 'Corps de requête invalide' } },
      { status: 400 }
    )
  }

  const { data: situation, error: situationError } = await supabase
    .from('school_situations')
    .select('id, child_id, trigger_type, description, status')
    .eq('id', situationId)
    .single()

  if (situationError || !situation) {
    console.error('[analyze] Situation introuvable:', situationError)
    return NextResponse.json(
      { data: null, error: { code: 'NOT_FOUND', message: 'Situation introuvable' } },
      { status: 404 }
    )
  }

  const sit = situation as {
    id: string
    child_id: string
    trigger_type: string
    description: string
    status: string
  }

  // Idempotency: return cached analysis if it exists
  const { data: existingAnalysis } = await supabase
    .from('analyses')
    .select('id, lumi_response')
    .eq('situation_id', situationId)
    .single()

  if (existingAnalysis) {
    const cached = existingAnalysis as { id: string; lumi_response: string }
    const { data: recommendations } = await supabase
      .from('recommendations')
      .select('id, title, description, estimated_duration, display_order, action_plans(id, status)')
      .eq('analysis_id', cached.id)
      .order('display_order')

    let explanation = ''
    try {
      const parsed = JSON.parse(cached.lumi_response) as { explanation?: string }
      explanation = parsed.explanation ?? ''
    } catch {
      explanation = ''
    }

    return NextResponse.json({
      data: { analysisId: cached.id, explanation, recommendations: recommendations ?? [] },
      error: null,
    })
  }

  const { data: child, error: childError } = await supabase
    .from('children')
    .select('first_name, school_grade, context_notes')
    .eq('id', sit.child_id)
    .single()

  if (childError || !child) {
    console.error('[analyze] Profil enfant introuvable:', childError)
    return NextResponse.json(
      { data: null, error: { code: 'NOT_FOUND', message: 'Profil enfant introuvable' } },
      { status: 404 }
    )
  }

  const c = child as { first_name: string; school_grade: string; context_notes: string | null }

  const lumiResult = await generateLumiAnalysis({
    childFirstName: c.first_name,
    schoolGrade: c.school_grade,
    contextNotes: c.context_notes ?? undefined,
    triggerType: sit.trigger_type,
    description: sit.description,
  })

  const { data: analysis, error: analysisError } = await supabase
    .from('analyses')
    .insert({
      situation_id: situationId,
      lumi_response: JSON.stringify(lumiResult),
      model_version: MODEL_VERSION,
    })
    .select('id')
    .single()

  if (analysisError || !analysis) {
    console.error('[analyze] Erreur INSERT analyses:', analysisError)
    return NextResponse.json(
      { data: null, error: { code: 'DB_ERROR', message: 'Erreur lors de la sauvegarde' } },
      { status: 500 }
    )
  }

  const analysisId = (analysis as { id: string }).id

  type SavedRec = {
    id: string
    title: string
    description: string
    estimated_duration: string
    display_order: number
    action_plans: Array<{ id: string; status: string }>
  }
  const savedRecommendations: SavedRec[] = []

  for (let i = 0; i < lumiResult.actions.length; i++) {
    const action = lumiResult.actions[i]

    const { data: rec, error: recError } = await supabase
      .from('recommendations')
      .insert({
        analysis_id: analysisId,
        title: action.title,
        description: action.description,
        estimated_duration: action.estimated_duration,
        display_order: i,
      })
      .select('id')
      .single()

    if (recError || !rec) {
      console.error('[analyze] Erreur INSERT recommendations:', recError)
      continue
    }

    const recId = (rec as { id: string }).id

    const { data: plan, error: planError } = await supabase
      .from('action_plans')
      .insert({
        recommendation_id: recId,
        situation_id: situationId,
        status: 'todo',
      })
      .select('id, status')
      .single()

    if (planError || !plan) {
      console.error('[analyze] Erreur INSERT action_plans:', planError)
    }

    const p = plan as { id: string; status: string } | null
    savedRecommendations.push({
      id: recId,
      title: action.title,
      description: action.description,
      estimated_duration: action.estimated_duration,
      display_order: i,
      action_plans: p ? [{ id: p.id, status: p.status }] : [],
    })
  }

  const { error: updateError } = await supabase
    .from('school_situations')
    .update({ status: 'processed' })
    .eq('id', situationId)

  if (updateError) {
    console.error('[analyze] Erreur UPDATE situation status:', updateError)
  }

  return NextResponse.json({
    data: {
      analysisId,
      explanation: lumiResult.explanation,
      recommendations: savedRecommendations,
    },
    error: null,
  })
}
