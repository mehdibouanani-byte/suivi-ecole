'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'

type Step = 'idle' | 'warning' | 'loading'

export default function DeleteAccountButton() {
  const router = useRouter()
  const [step, setStep] = useState<Step>('idle')
  const [error, setError] = useState<string | null>(null)

  async function handleConfirm() {
    setStep('loading')
    setError(null)

    try {
      const res = await fetch('/api/account/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      })

      if (!res.ok) {
        const body = await res.json() as { error?: { message?: string } }
        setError(body.error?.message ?? 'Une erreur est survenue. Veuillez réessayer.')
        setStep('warning')
        return
      }

      const supabase = createClient()
      await supabase.auth.signOut()
      router.push('/')
      router.refresh()
    } catch {
      setError('Une erreur réseau est survenue. Veuillez réessayer.')
      setStep('warning')
    }
  }

  if (step === 'idle') {
    return (
      <Button
        variant="destructive"
        className="w-full"
        onClick={() => setStep('warning')}
      >
        Supprimer mon compte
      </Button>
    )
  }

  return (
    <div className="space-y-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4">
      <p className="text-sm font-medium text-destructive">
        Cette action est irréversible. Toutes vos données seront supprimées.
      </p>
      <p className="text-xs text-muted-foreground">
        Profil enfant, situations, réponses de Lumi et plans d&apos;action seront définitivement effacés.
      </p>

      {error && (
        <p role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}

      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={() => { setStep('idle'); setError(null) }}
          disabled={step === 'loading'}
        >
          Annuler
        </Button>
        <Button
          variant="destructive"
          size="sm"
          className="flex-1"
          onClick={handleConfirm}
          disabled={step === 'loading'}
        >
          {step === 'loading' ? 'Suppression…' : 'Confirmer la suppression'}
        </Button>
      </div>
    </div>
  )
}
