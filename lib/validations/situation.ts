import { z } from 'zod'
import type { TriggerType } from '@/types/app'

export const TRIGGER_TYPES = [
  'bulletin',
  'teacher_remark',
  'observed_difficulty',
  'meeting_prep',
  'other',
] as const

export const TRIGGER_LABELS: Record<TriggerType, string> = {
  bulletin: 'Bulletin',
  teacher_remark: 'Remarque enseignant',
  observed_difficulty: 'Difficulté observée',
  meeting_prep: 'Préparation réunion',
  other: 'Autre',
}

export const situationSchema = z.object({
  triggerType: z.enum(TRIGGER_TYPES, {
    error: 'Veuillez sélectionner un déclencheur',
  }),
  description: z
    .string()
    .min(10, 'La description doit faire au moins 10 caractères')
    .max(500, 'La description ne peut pas dépasser 500 caractères'),
})

export type SituationFormData = z.infer<typeof situationSchema>
