'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Plus, Clock, Settings } from 'lucide-react'

const NAV_ITEMS = [
  { href: '/home', icon: Home, label: 'Accueil', prominent: false },
  { href: '/situation/new/trigger', icon: Plus, label: 'Nouvelle situation', prominent: true },
  { href: '/history', icon: Clock, label: 'Historique', prominent: false },
  { href: '/settings', icon: Settings, label: 'Paramètres', prominent: false },
] as const

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background">
      <div className="flex h-16 items-center justify-around px-4">
        {NAV_ITEMS.map(({ href, icon: Icon, label, prominent }) => {
          const isActive = !prominent && (pathname === href || pathname.startsWith(href + '/'))
          return (
            <Link
              key={href}
              href={href}
              aria-label={label}
              className={
                prominent
                  ? 'flex items-center justify-center rounded-full bg-primary p-3 text-primary-foreground shadow-md'
                  : `flex flex-col items-center gap-0.5 ${isActive ? 'text-primary' : 'text-muted-foreground'}`
              }
            >
              <Icon size={prominent ? 22 : 20} strokeWidth={2} />
              {!prominent && <span className="text-[10px] leading-none">{label}</span>}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
