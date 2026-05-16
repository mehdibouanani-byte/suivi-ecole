import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import DeleteAccountButton from '@/components/settings/DeleteAccountButton'
import LogoutButton from '@/components/settings/LogoutButton'

export default async function SettingsPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: children } = await supabase
    .from('children')
    .select('first_name, school_grade')
    .eq('user_id', user!.id)
    .limit(1)

  const child = (children as Array<{ first_name: string; school_grade: string }> | null)?.[0] ?? null

  const email = user?.email ?? ''

  return (
    <main className="min-h-screen px-4 pt-8 pb-24">
      <div className="mx-auto max-w-sm space-y-8">
        <h1 className="text-xl font-semibold">Paramètres</h1>

        {/* Section 1 — Profil enfant */}
        <section className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Profil enfant
          </h2>
          {child ? (
            <div className="rounded-lg border border-input bg-background px-4 py-3 space-y-1">
              <p className="text-sm font-medium">{child.first_name}</p>
              <p className="text-xs text-muted-foreground">{child.school_grade}</p>
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-border px-4 py-3">
              <p className="text-sm text-muted-foreground">Aucun profil enfant</p>
            </div>
          )}
          <Link
            href="/onboarding/child-profile"
            className="flex items-center justify-between rounded-md border border-input px-4 py-3 text-sm hover:bg-accent transition-colors"
          >
            <span>Modifier le profil</span>
            <span className="text-muted-foreground">→</span>
          </Link>
        </section>

        {/* Section 2 — Compte */}
        <section className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Compte
          </h2>
          <div className="rounded-lg border border-input bg-background px-4 py-3">
            <p className="text-xs text-muted-foreground">Email</p>
            <p className="text-sm font-medium">{email}</p>
          </div>
          <Link
            href="/settings/change-password"
            className="flex items-center justify-between rounded-md border border-input px-4 py-3 text-sm hover:bg-accent transition-colors"
          >
            <span>Modifier mon mot de passe</span>
            <span className="text-muted-foreground">→</span>
          </Link>
          <LogoutButton />
        </section>

        {/* Section 3 — Confidentialité */}
        <section className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Confidentialité
          </h2>
          <div className="space-y-2">
            <Link
              href="/legal/terms"
              className="flex items-center justify-between rounded-md border border-input px-4 py-3 text-sm hover:bg-accent transition-colors"
            >
              <span>Conditions d&apos;utilisation</span>
              <span className="text-muted-foreground">→</span>
            </Link>
            <Link
              href="/legal/privacy"
              className="flex items-center justify-between rounded-md border border-input px-4 py-3 text-sm hover:bg-accent transition-colors"
            >
              <span>Politique de confidentialité</span>
              <span className="text-muted-foreground">→</span>
            </Link>
          </div>
          <p className="text-xs text-muted-foreground px-1">
            Vos données sont hébergées en Europe et ne sont jamais vendues.
          </p>
        </section>

        {/* Section 4 — Supprimer mon compte */}
        <section className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Zone de danger
          </h2>
          <DeleteAccountButton />
        </section>
      </div>
    </main>
  )
}
