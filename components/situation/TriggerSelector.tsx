'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { FileText, MessageSquare, BookOpen, Users, HelpCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TRIGGER_TYPES } from '@/lib/validations/situation'
import type { TriggerType } from '@/types/app'

type TriggerConfig = {
  label: (name: string) => string
  icon: React.ElementType
  description: string
}

const TRIGGER_CONFIG: Record<TriggerType, TriggerConfig> = {
  bulletin: {
    label: (name: string) => `J’ai reçu le bulletin${name ? ` de ${name}` : ''}`,
    icon: FileText,
    description: 'Résultats, appréciations, moyennes',
  },
  teacher_remark: {
    label: () => "L’enseignant m’a fait une remarque",
    icon: MessageSquare,
    description: 'Un message, un appel ou une rencontre',
  },
  observed_difficulty: {
    label: (name: string) => `${name || 'Mon enfant'} a du mal avec quelque chose`,
    icon: BookOpen,
    description: 'Une matière, un comportement, un blocage',
  },
  meeting_prep: {
    label: () => 'Je veux préparer une réunion',
    icon: Users,
    description: 'Réunion parents-enseignants ou entretien',
  },
  other: {
    label: () => 'Autre chose',
    icon: HelpCircle,
    description: 'Une situation que vous ne savez pas comment catégoriser',
  },
}

export default function TriggerSelector({ firstName }: { firstName: string }) {
  const router = useRouter()
  const [selected, setSelected] = useState<TriggerType | null>(null)

  function handleContinue() {
    if (!selected) return
    router.push(`/situation/new/describe?trigger=${selected}`)
  }

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">{"Qu’est-ce qui se passe ?"}</h1>

      <div className="space-y-3">
        {TRIGGER_TYPES.map((type) => {
          const config = TRIGGER_CONFIG[type]
          const Icon = config.icon
          const isSelected = selected === type

          return (
            <button
              key={type}
              type="button"
              onClick={() => setSelected(type)}
              className={`w-full flex items-start gap-4 rounded-lg border p-4 text-left transition-colors ${
                isSelected
                  ? 'border-primary bg-primary/5'
                  : 'border-input bg-background hover:bg-accent'
              }`}
            >
              <div
                className={`mt-0.5 flex-shrink-0 rounded-md p-2 ${
                  isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                }`}
              >
                <Icon size={18} strokeWidth={2} />
              </div>
              <div className="space-y-0.5">
                <p className="text-sm font-medium">{config.label(firstName)}</p>
                <p className="text-xs text-muted-foreground">{config.description}</p>
              </div>
            </button>
          )
        })}
      </div>

      <Button className="w-full" disabled={!selected} onClick={handleContinue}>
        Continuer
      </Button>
    </div>
  )
}
