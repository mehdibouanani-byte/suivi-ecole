import { z } from 'zod'

export const SCHOOL_GRADES = ['CP', 'CE1', 'CE2', 'CM1', 'CM2'] as const

export const childProfileSchema = z.object({
  firstName: z
    .string()
    .min(1, 'Le prénom est obligatoire')
    .max(50, 'Le prénom ne peut pas dépasser 50 caractères'),
  schoolGrade: z.enum(SCHOOL_GRADES, {
    error: 'Veuillez sélectionner un niveau scolaire',
  }),
  contextNotes: z.string().max(500, 'Les notes ne peuvent pas dépasser 500 caractères').optional(),
})

export type ChildProfileFormData = z.infer<typeof childProfileSchema>
