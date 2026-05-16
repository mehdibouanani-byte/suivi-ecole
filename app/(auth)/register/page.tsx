'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { registerSchema } from '@/lib/validations/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'

export default function RegisterPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rgpdConsent, setRgpdConsent] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    const result = registerSchema.safeParse({ email, password, rgpdConsent })
    if (!result.success) {
      setError(result.error.issues[0].message)
      return
    }

    setLoading(true)
    const supabase = createClient()

    const { data, error: signUpError } = await supabase.auth.signUp({ email, password })

    if (signUpError) {
      if (
        signUpError.message.toLowerCase().includes('already registered') ||
        signUpError.message.toLowerCase().includes('already exists') ||
        signUpError.code === 'user_already_exists'
      ) {
        setError('Cette adresse email est déjà utilisée.')
      } else {
        setError('Une erreur est survenue. Veuillez réessayer.')
      }
      setLoading(false)
      return
    }

    if (data.user) {
      // Insertion dans public.users avec le consentement RGPD
      // Requiert que la migration DATA_MODEL.md ait été exécutée dans Supabase
      const { error: insertError } = await supabase.from('users').insert({
        id: data.user.id,
        email: data.user.email,
        rgpd_consent: true,
        rgpd_consent_at: new Date().toISOString(),
      })

      if (insertError) {
        // La table public.users n'existe pas encore (migration non exécutée)
        // L'auth fonctionne, on continue vers l'onboarding
        console.warn('[BLOC 1] Insertion public.users échouée — vérifier la migration SQL :', insertError.message)
      }
    }

    router.push('/onboarding/child-profile')
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold">Créer un compte</h1>
          <p className="text-sm text-muted-foreground">
            Déjà un compte ?{' '}
            <Link href="/login" className="underline underline-offset-4">
              Se connecter
            </Link>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="password">Mot de passe</Label>
            <Input
              id="password"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              placeholder="8 caractères minimum"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="flex items-start gap-3 pt-1">
            <Checkbox
              id="rgpd"
              checked={rgpdConsent}
              onCheckedChange={(checked) => setRgpdConsent(checked === true)}
            />
            <Label htmlFor="rgpd" className="text-sm leading-snug font-normal cursor-pointer">
              J&rsquo;accepte la{' '}
              <Link href="/legal/privacy" className="underline underline-offset-4" target="_blank">
                politique de confidentialité
              </Link>{' '}
              et le traitement de mes données
            </Label>
          </div>

          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}

          <Button type="submit" className="w-full" disabled={!rgpdConsent || loading}>
            {loading ? 'Création du compte…' : 'Créer mon compte'}
          </Button>
        </form>
      </div>
    </main>
  )
}
