import Link from 'next/link'

// TODO: rédiger la politique de confidentialité complète avant le lancement bêta
// Voir SECURITY_PRIVACY.md pour le contenu requis
export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12 space-y-4">
      <h1 className="text-2xl font-semibold">Politique de confidentialité</h1>
      <p className="text-muted-foreground">
        Ce document est en cours de rédaction et sera disponible avant le lancement public.
      </p>
      <p className="text-sm text-muted-foreground">
        Pour toute question relative à vos données personnelles, contactez-nous à{' '}
        <strong>privacy@suiviecole.fr</strong>.
      </p>
      <Link href="/register" className="text-sm underline underline-offset-4">
        ← Retour
      </Link>
    </main>
  )
}
