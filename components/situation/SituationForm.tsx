'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { situationSchema, TRIGGER_LABELS } from '@/lib/validations/situation'
import { Button } from '@/components/ui/button'
import type { TriggerType } from '@/types/app'

const DRAFT_KEY = 'situation_draft'

const TRIGGER_PLACEHOLDERS: Record<TriggerType, string> = {
  bulletin: `Ex : La moyenne en maths est passée de 14 à 9. Le commentaire dit qu’il ne participe plus.`,
  teacher_remark: `Ex : La maîtresse m’a dit qu’il ne finit jamais ses exercices en classe.`,
  observed_difficulty: `Ex : Il pleure chaque soir avant les devoirs de lecture et dit que ça lui fait mal à la tête.`,
  meeting_prep: `Ex : Je veux parler du manque de confiance en lui et de ses difficultés en calcul mental.`,
  other: `Décrivez la situation en quelques mots.`,
}

const TRIGGER_QUESTIONS: Record<TriggerType, string> = {
  bulletin: "Qu'est-ce qui vous a interpellé dans le bulletin ?",
  teacher_remark: "Qu'est-ce que l'enseignant vous a dit ?",
  observed_difficulty: "Qu'est-ce que vous observez ?",
  meeting_prep: 'Quels sujets voulez-vous aborder ?',
  other: 'Décrivez la situation en quelques mots.',
}

interface Props {
  triggerType: TriggerType
  childId: string
}

export default function SituationForm({ triggerType, childId }: Props) {
  const router = useRouter()
  const [description, setDescription] = useState<string>(() => {
    if (typeof window === 'undefined') return ''
    return localStorage.getItem(DRAFT_KEY) ?? ''
  })
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    const value = e.target.value
    setDescription(value)
    localStorage.setItem(DRAFT_KEY, value)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    const result = situationSchema.safeParse({ triggerType, description })
    if (!result.success) {
      setError(result.error.issues[0].message)
      return
    }

    if (!childId) {
      setError('Profil enfant introuvable. Veuillez recréer le profil.')
      return
    }

    setLoading(true)
    const supabase = createClient()

    const { data, error: insertError } = await supabase
      .from('school_situations')
      .insert({
        child_id: childId,
        trigger_type: triggerType,
        description: description.trim(),
        status: 'open',
      })
      .select('id')
      .single()

    if (insertError || !data) {
      console.error('[describe] Erreur Supabase insert situation:', insertError)
      setError('Une erreur est survenue, réessayez.')
      setLoading(false)
      return
    }

    localStorage.removeItem(DRAFT_KEY)
    router.push(`/situation/${(data as { id: string }).id}`)
  }

  const triggerLabel = TRIGGER_LABELS[triggerType]
  const placeholder = TRIGGER_PLACEHOLDERS[triggerType]
  const question = TRIGGER_QUESTIONS[triggerType]
  const canSubmit = description.length >= 10 && !loading

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <span className="inline-block rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
          {triggerLabel}
        </span>
        <h1 className="text-xl font-semibold">{question}</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1">
          <div className="flex justify-end">
            <span className="text-xs text-muted-foreground">{description.length} / 500</span>
          </div>
          <textarea
            className="flex min-h-40 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
            maxLength={500}
            placeholder={placeholder}
            value={description}
            onChange={handleChange}
            autoFocus
          />
        </div>

        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}

        <Button type="submit" className="w-full" disabled={!canSubmit}>
          {loading ? 'Envoi…' : 'Envoyer à Lumi'}
        </Button>
      </form>
    </div>
  )
}
