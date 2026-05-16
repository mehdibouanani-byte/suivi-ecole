import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(1, 'Mot de passe requis'),
})

export const registerSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(8, 'Le mot de passe doit faire au moins 8 caractères'),
  // boolean().refine() garantit la compatibilité Zod v4
  rgpdConsent: z
    .boolean()
    .refine((v) => v === true, 'Le consentement RGPD est obligatoire pour créer un compte'),
})

export const resetPasswordSchema = z.object({
  email: z.string().email('Email invalide'),
})

export type LoginFormData = z.infer<typeof loginSchema>
export type RegisterFormData = z.infer<typeof registerSchema>
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>
