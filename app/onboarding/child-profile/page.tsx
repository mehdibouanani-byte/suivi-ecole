'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { childProfileSchema, SCHOOL_GRADES } from '@/lib/validations/profile'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function ChildProfilePage() {
  const router = useRouter()
  const [firstName, setFirstName] = useState('')
  const [schoolGrade, setSchoolGrade] = useState<string>('')
  const [contextNotes, setContextNotes] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    async function checkExistingChild() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
        return
      }
      const { data: children } = await supabase
        .from('children')
        .select('id, first_name, school_grade, context_notes')
        .eq('user_id', user.id)
        .limit(1)
      if (children && children.length > 0) {
        const child = children[0]
        setFirstName(child.first_name ?? '')
        setSchoolGrade(child.school_grade ?? '')
        setContextNotes(child.context_notes ?? '')
      }
      setChecking(false)
    }
    checkExistingChild()
  }, [router])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    const result = childProfileSchema.safeParse({ firstName, schoolGrade, contextNotes: contextNotes || undefined })
    if (!result.success) {
      setError(result.error.issues[0].message)
      return
    }

    setLoading(true)
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      router.push('/login')
      return
    }

    const { data: existing } = await supabase
      .from('children')
      .select('id')
      .eq('user_id', user.id)
      .limit(1)

    let dbError
    if (existing && existing.length > 0) {
      const { error: updateError } = await supabase
        .from('children')
        .update({
          first_name: result.data.firstName,
          school_grade: result.data.schoolGrade,
          context_notes: result.data.contextNotes ?? null,
        })
        .eq('id', existing[0].id)
      dbError = updateError
    } else {
      const { error: insertError } = await supabase.from('children').insert({
        user_id: user.id,
        first_name: result.data.firstName,
        school_grade: result.data.schoolGrade,
        context_notes: result.data.contextNotes ?? null,
      })
      dbError = insertError
    }

    if (dbError) {
      setError('Une erreur est survenue. Veuillez réessayer.')
      setLoading(false)
      return
    }

    router.push('/home')
  }

  if (checking) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4">
        <p className="text-sm text-muted-foreground">Chargement…</p>
      </main>
    )
  }

  const buttonLabel = firstName.trim()
    ? `Enregistrer le profil de ${firstName.trim()}`
    : 'Enregistrer le profil'

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold">Profil de votre enfant</h1>
          <p className="text-sm text-muted-foreground">
            Ces informations aident Lumi à personnaliser ses réponses.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1">
            <Label htmlFor="firstName">Prénom de votre enfant</Label>
            <Input
              id="firstName"
              type="text"
              autoComplete="off"
              required
              maxLength={50}
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Niveau scolaire</Label>
            <div className="flex flex-wrap gap-2">
              {SCHOOL_GRADES.map((grade) => (
                <button
                  key={grade}
                  type="button"
                  onClick={() => setSchoolGrade(grade)}
                  className={`min-h-11 min-w-14 rounded-md border px-3 py-2 text-sm font-medium transition-colors ${
                    schoolGrade === grade
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-input bg-background hover:bg-accent hover:text-accent-foreground'
                  }`}
                >
                  {grade}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <Label htmlFor="contextNotes">Notes de contexte (optionnel)</Label>
              <span className="text-xs text-muted-foreground">{contextNotes.length}/500</span>
            </div>
            <textarea
              id="contextNotes"
              className="flex min-h-24 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
              maxLength={500}
              placeholder="Ex : hypersensible, dyslexique, aime les sciences…"
              value={contextNotes}
              onChange={(e) => setContextNotes(e.target.value)}
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}

          <Button type="submit" className="w-full" disabled={loading || !schoolGrade}>
            {loading ? 'Enregistrement…' : buttonLabel}
          </Button>
        </form>
      </div>
    </main>
  )
}
