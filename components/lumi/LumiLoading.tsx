'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const MESSAGES = [
  'Lumi lit votre situation…',
  'Lumi réfléchit…',
  'Lumi prépare une réponse pour vous…',
]

export default function LumiLoading({ situationId }: { situationId: string }) {
  const router = useRouter()
  const [messageIndex, setMessageIndex] = useState(0)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((i) => (i + 1) % MESSAGES.length)
    }, 2000)

    const analyze = async () => {
      try {
        const res = await fetch('/api/lumi/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ situationId }),
        })
        if (res.ok) {
          router.refresh()
        } else {
          console.error('[LumiLoading] Erreur API:', res.status)
          setFailed(true)
        }
      } catch (err) {
        console.error('[LumiLoading] Erreur réseau:', err)
        setFailed(true)
      } finally {
        clearInterval(interval)
      }
    }

    void analyze()

    return () => clearInterval(interval)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [situationId])

  if (failed) {
    return (
      <div className="rounded-lg border border-dashed border-border bg-muted/30 p-4 space-y-3 text-center">
        <p className="text-sm text-muted-foreground">
          Lumi n&apos;a pas pu analyser votre situation pour le moment. Réessayez dans quelques instants.
        </p>
        <Link href="/home" className="text-sm font-medium underline underline-offset-4">
          Retour à l&apos;accueil
        </Link>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-dashed border-border bg-muted/30 p-4 text-center">
      <p className="text-sm text-muted-foreground animate-pulse">
        {MESSAGES[messageIndex]}
      </p>
    </div>
  )
}
