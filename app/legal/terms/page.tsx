import Link from 'next/link'

// TODO: rédiger les CGU complètes avant le lancement bêta — voir SECURITY_PRIVACY.md
export default function TermsPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12 space-y-4">
      <h1 className="text-2xl font-semibold">Conditions d&apos;utilisation</h1>
      <p className="text-muted-foreground">
        Ce document est en cours de rédaction et sera disponible avant le lancement public.
      </p>
      <p className="text-sm text-muted-foreground">
        Pour toute question, contactez-nous à <strong>contact@suiviecole.fr</strong>.
      </p>
      <Link href="/settings" className="text-sm underline underline-offset-4">
        ← Retour aux paramètres
      </Link>
    </main>
  )
}
