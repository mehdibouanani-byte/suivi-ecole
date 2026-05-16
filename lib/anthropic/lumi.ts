import { readFileSync } from 'fs'
import { join } from 'path'
import { anthropic } from './client'
import { moderateResponse } from './moderation'

const MODEL = 'claude-sonnet-4-20250514'
const TIMEOUT_MS = 15_000

const TRIGGER_LABELS_FR: Record<string, string> = {
  bulletin: "J'ai reçu le bulletin",
  teacher_remark: "L'enseignant m'a fait une remarque",
  observed_difficulty: "Mon enfant a du mal avec quelque chose",
  meeting_prep: "Je veux préparer une réunion",
  other: 'Autre',
}

export type LumiAction = {
  title: string
  description: string
  estimated_duration: string
}

export type LumiAnalysisResult = {
  explanation: string
  actions: LumiAction[]
}

const FALLBACK: LumiAnalysisResult = {
  explanation:
    "Je n'ai pas suffisamment d'informations pour vous répondre précisément. Ce que vous décrivez mérite d'en parler directement avec l'enseignant — il ou elle vous donnera une perspective directe sur ce qu'il observe en classe.",
  actions: [],
}

function loadSystemPrompt(): string {
  if (process.env.LUMI_SYSTEM_PROMPT) {
    return process.env.LUMI_SYSTEM_PROMPT
  }
  try {
    return readFileSync(join(process.cwd(), 'ai/lumi-system-prompt.md'), 'utf-8')
  } catch (err) {
    console.error('[lumi] Impossible de charger le prompt système:', err)
    return ''
  }
}

function buildUserMessage(params: {
  childFirstName: string
  schoolGrade: string
  contextNotes?: string
  triggerType: string
  description: string
}): string {
  const triggerLabel = TRIGGER_LABELS_FR[params.triggerType] ?? 'Autre'
  return [
    `Enfant : ${params.childFirstName}, ${params.schoolGrade}`,
    params.contextNotes ? `Contexte : ${params.contextNotes}` : null,
    `Type de situation : ${triggerLabel}`,
    `Description du parent : ${params.description}`,
  ]
    .filter(Boolean)
    .join('\n')
}

async function callAnthropic(systemPrompt: string, userMessage: string): Promise<string | null> {
  const timeoutPromise = new Promise<null>((resolve) => {
    setTimeout(() => {
      console.error('[lumi] Timeout dépassé (15s)')
      resolve(null)
    }, TIMEOUT_MS)
  })

  const apiPromise = anthropic.messages
    .create({
      model: MODEL,
      max_tokens: 600,
      temperature: 0.3,
      system: systemPrompt,
      messages: [{ role: 'user', content: userMessage }],
    })
    .then((response) =>
      response.content[0].type === 'text' ? response.content[0].text : null
    )
    .catch((err: unknown) => {
      console.error('[lumi] Erreur API Anthropic:', err)
      return null
    })

  return Promise.race([apiPromise, timeoutPromise])
}

function parseAndValidate(raw: string): LumiAnalysisResult | null {
  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    return null
  }

  if (!parsed || typeof parsed !== 'object') return null
  const obj = parsed as Record<string, unknown>

  if (typeof obj.explanation !== 'string' || !obj.explanation.trim()) return null
  if (!Array.isArray(obj.actions)) return null

  const actions: LumiAction[] = (obj.actions as unknown[])
    .slice(0, 2)
    .filter(
      (a): a is LumiAction =>
        typeof (a as Record<string, unknown>).title === 'string' &&
        typeof (a as Record<string, unknown>).description === 'string'
    )
    .map((a) => ({
      title: (a as LumiAction).title,
      description: (a as LumiAction).description,
      estimated_duration: typeof (a as LumiAction).estimated_duration === 'string'
        ? (a as LumiAction).estimated_duration
        : '',
    }))

  return { explanation: obj.explanation, actions }
}

export async function generateLumiAnalysis(params: {
  childFirstName: string
  schoolGrade: string
  contextNotes?: string
  triggerType: string
  description: string
}): Promise<LumiAnalysisResult> {
  const systemPrompt = loadSystemPrompt()
  const userMessage = buildUserMessage(params)

  const rawText = await callAnthropic(systemPrompt, userMessage)
  if (!rawText) return FALLBACK

  const moderation = moderateResponse(rawText)
  if (!moderation.safe) {
    console.warn(`[lumi] Terme interdit dans la réponse : "${moderation.term}"`)
    return FALLBACK
  }

  const parsed = parseAndValidate(rawText)
  if (parsed) return parsed

  // Retry once on invalid JSON
  console.warn('[lumi] JSON invalide, retry...')
  const rawText2 = await callAnthropic(systemPrompt, userMessage)
  if (!rawText2) return FALLBACK

  const moderation2 = moderateResponse(rawText2)
  if (!moderation2.safe) {
    console.warn(`[lumi] Terme interdit après retry : "${moderation2.term}"`)
    return FALLBACK
  }

  const parsed2 = parseAndValidate(rawText2)
  if (!parsed2) {
    console.error('[lumi] JSON invalide après retry')
    return FALLBACK
  }

  return parsed2
}
