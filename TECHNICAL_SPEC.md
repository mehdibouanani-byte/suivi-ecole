# TECHNICAL_SPEC.md — SUIVI ÉCOLE
> Spécification technique · Stack · Structure · Conventions · Version 1.0

---

## Stack retenue

| Couche | Technologie | Justification |
|---|---|---|
| **Framework** | Next.js 14+ (App Router) | SSR/SSG, API Routes intégrées, déploiement Vercel optimal, TypeScript natif |
| **Langage** | TypeScript strict | Typage fort, erreurs à la compilation, meilleure maintenabilité |
| **Style** | Tailwind CSS | Utilitaires, mobile-first natif, cohérence sans sur-ingénierie CSS |
| **Composants UI** | shadcn/ui | Composants accessibles, personnalisables, pas de dépendance lourde |
| **Base de données** | Supabase (PostgreSQL) | Auth + BDD + RLS + Storage dans une seule plateforme, DX excellente |
| **Auth** | Supabase Auth | JWT natif, email/password, session management, compatible RGPD |
| **IA** | API Anthropic (Claude Sonnet) | Qualité de génération, contrôle fin du comportement via system prompt |
| **Stockage fichiers** | Supabase Storage | Pour V1 (bulletins), préparé dans l'architecture |
| **Déploiement** | Vercel | CI/CD natif avec Next.js, preview deployments, edge network |
| **Monitoring** | Vercel Analytics + logs | Suffisant pour le MVP |

---

## Ce qui est exclu de la stack MVP

| Technologie | Raison |
|---|---|
| React Native / Expo | Conditionnel Phase 4 — voir DEC-001 |
| Flutter | Même raison |
| GraphQL | REST (API Routes Next.js) suffit au MVP |
| Redis / cache externe | Pas nécessaire au MVP |
| Queue / workers | Pas de traitement asynchrone lourd en MVP |
| WhatsApp API | Reporté V1 — architecture préparée |
| Stripe | Reporté V1 (paiement) |
| Publication App Store / Play Store | Hors MVP — Phase 4 conditionnelle |

## Règles d'architecture (préparation future)

Ces règles s'appliquent dès le MVP pour faciliter les évolutions sans refonte.

**Mobile-first** : tous les composants conçus pour 375px minimum. Aucune fonctionnalité desktop-only.

**Séparation stricte des couches** :
- `components/` → UI uniquement, aucune logique métier
- `lib/anthropic/` → tout ce qui concerne Lumi, isolé
- `lib/supabase/` → accès data, isolé
- `lib/whatsapp/` → stub préparé, aucune implémentation MVP
- `hooks/` → état et effets React, pas d'appels API directs
- `app/api/` → logique métier et orchestration

**Types TypeScript propres** : aucun `any`, interfaces d'entités centralisées dans `types/`.

**Services isolés** : `generateLumiAnalysis()` et `sendWhatsAppMessage()` sont des fonctions pures appelables depuis n'importe quel contexte futur (Next.js, React Native, workers).

**Aucune dépendance React Native dans le MVP** : aucun import de bibliothèque incompatible web.

---

## Structure de projet

```
suivi-ecole/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Groupe de routes non authentifiées
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── register/
│   │   │   └── page.tsx
│   │   └── reset-password/
│   │       └── page.tsx
│   ├── (app)/                    # Groupe de routes authentifiées
│   │   ├── layout.tsx            # Layout avec bottom nav
│   │   ├── home/
│   │   │   └── page.tsx          # Accueil parent
│   │   ├── situation/
│   │   │   ├── new/
│   │   │   │   ├── trigger/
│   │   │   │   │   └── page.tsx  # Sélection déclencheur
│   │   │   │   └── describe/
│   │   │   │       └── page.tsx  # Saisie libre
│   │   │   └── [id]/
│   │   │       └── page.tsx      # Situation + réponse Lumi
│   │   ├── history/
│   │   │   └── page.tsx          # Historique
│   │   └── settings/
│   │       └── page.tsx          # Paramètres
│   ├── onboarding/
│   │   └── child-profile/
│   │       └── page.tsx          # Création profil enfant
│   ├── landing/
│   │   └── page.tsx              # Landing publique
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Redirect vers landing ou home
│
├── api/                          # Next.js API Routes (App Router)
│   ├── lumi/
│   │   └── analyze/
│   │       └── route.ts          # POST : génère la réponse Lumi
│   │   └── follow-up/
│   │       └── route.ts          # POST : question de suivi
│   ├── situations/
│   │   └── route.ts              # GET (liste), POST (création)
│   ├── action-plans/
│   │   └── [id]/
│   │       └── route.ts          # PATCH (mise à jour statut)
│   └── account/
│       └── delete/
│           └── route.ts          # DELETE (suppression compte RGPD)
│
├── components/                   # Composants réutilisables
│   ├── ui/                       # shadcn/ui (généré automatiquement)
│   ├── lumi/
│   │   ├── LumiResponse.tsx      # Affichage réponse Lumi
│   │   ├── LumiLoading.tsx       # État de chargement
│   │   └── LumiFollowUp.tsx      # Question de suivi
│   ├── situation/
│   │   ├── TriggerSelector.tsx   # Sélection du déclencheur
│   │   ├── SituationForm.tsx     # Formulaire de saisie
│   │   └── SituationCard.tsx     # Carte dans l'historique
│   ├── action/
│   │   └── ActionCard.tsx        # Carte action avec statut
│   ├── layout/
│   │   ├── BottomNav.tsx         # Navigation mobile
│   │   └── PageHeader.tsx        # En-tête de page
│   └── shared/
│       ├── LoadingSpinner.tsx
│       └── ErrorMessage.tsx
│
├── lib/                          # Utilitaires et services
│   ├── supabase/
│   │   ├── client.ts             # Client Supabase (browser)
│   │   └── server.ts             # Client Supabase (server)
│   ├── anthropic/
│   │   ├── client.ts             # Client Anthropic
│   │   ├── lumi.ts               # Logique d'appel Lumi
│   │   └── moderation.ts         # Filtre termes interdits
│   ├── validations/
│   │   ├── situation.ts          # Zod schemas
│   │   └── profile.ts
│   └── utils/
│       ├── date.ts
│       └── text.ts
│
├── ai/
│   └── lumi-system-prompt.md     # Prompt système Lumi (source de vérité)
│
├── types/
│   ├── database.ts               # Types générés Supabase
│   └── app.ts                    # Types applicatifs
│
├── hooks/                        # React hooks custom
│   ├── useChild.ts
│   ├── useSituations.ts
│   └── useActionPlan.ts
│
├── public/
│   ├── icons/                    # PWA icons
│   └── manifest.json             # PWA manifest
│
├── styles/
│   └── globals.css               # Tailwind + variables CSS
│
├── middleware.ts                 # Auth middleware Next.js
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── .env.local                    # Variables d'environnement (non commité)
├── .env.example                  # Template variables
└── package.json
```

---

## Variables d'environnement

```bash
# .env.example

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...   # Server-side uniquement, jamais exposé

# Anthropic
ANTHROPIC_API_KEY=sk-ant-...       # Server-side uniquement, jamais exposé

# App
NEXT_PUBLIC_APP_URL=https://suiviecole.fr

# V1 — WhatsApp (préparer maintenant, pas utiliser)
# TWILIO_ACCOUNT_SID=
# TWILIO_AUTH_TOKEN=
# TWILIO_WHATSAPP_FROM=
```

**Règle absolue** : `SUPABASE_SERVICE_ROLE_KEY` et `ANTHROPIC_API_KEY` ne sont jamais utilisés côté client. Jamais dans un fichier préfixé `NEXT_PUBLIC_`.

---

## Conventions de code

### TypeScript

```typescript
// Types de base pour les entités
interface Child {
  id: string
  userId: string
  firstName: string
  schoolGrade: SchoolGrade
  contextNotes?: string
  createdAt: string
  updatedAt: string
}

type SchoolGrade = 'CP' | 'CE1' | 'CE2' | 'CM1' | 'CM2'
type TriggerType = 'bulletin' | 'teacher_remark' | 'observed_difficulty' | 'meeting_prep' | 'other'
type ActionStatus = 'todo' | 'in_progress' | 'done' | 'skipped'
```

### Nommage

| Élément | Convention | Exemple |
|---|---|---|
| Composants | PascalCase | `LumiResponse.tsx` |
| Hooks | camelCase, préfixe `use` | `useChild.ts` |
| Fonctions | camelCase | `generateLumiResponse()` |
| Types / Interfaces | PascalCase | `SchoolSituation` |
| Variables | camelCase | `childProfile` |
| Constantes | UPPER_SNAKE_CASE | `MAX_RESPONSE_TOKENS` |
| Fichiers non-composants | kebab-case | `lumi-system-prompt.md` |

### API Routes

Format de réponse standard :

```typescript
// Succès
{ data: T, error: null }

// Erreur
{ data: null, error: { code: string, message: string } }
```

Codes d'erreur :

| Code | Description |
|---|---|
| `UNAUTHORIZED` | Non authentifié |
| `FORBIDDEN` | Accès refusé (données d'un autre user) |
| `NOT_FOUND` | Ressource inexistante |
| `VALIDATION_ERROR` | Données invalides |
| `LUMI_UNAVAILABLE` | Erreur API Anthropic |
| `LUMI_MODERATION` | Réponse bloquée par le filtre |
| `RATE_LIMITED` | Trop de requêtes |

---

## Configuration PWA

```json
// public/manifest.json
{
  "name": "Suivi École",
  "short_name": "Suivi École",
  "description": "L'assistant qui aide les parents à comprendre la scolarité de leur enfant",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#4F7FD4",
  "icons": [
    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```

---

## Appel à l'API Lumi (pattern)

```typescript
// lib/anthropic/lumi.ts

const LUMI_SYSTEM_PROMPT = fs.readFileSync('ai/lumi-system-prompt.md', 'utf-8')

export async function generateLumiAnalysis(params: {
  childFirstName: string
  schoolGrade: SchoolGrade
  contextNotes?: string
  triggerType: TriggerType
  description: string
}): Promise<{ response: string; tokenCount: number }> {

  const userMessage = buildUserMessage(params)

  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 400,
    temperature: 0.3,
    system: LUMI_SYSTEM_PROMPT,
    messages: [{ role: 'user', content: userMessage }]
  })

  const text = response.content[0].type === 'text' ? response.content[0].text : ''

  // Filtre de modération
  const moderated = moderateResponse(text)
  if (!moderated.safe) {
    return { response: FALLBACK_RESPONSE, tokenCount: response.usage.output_tokens }
  }

  return {
    response: text,
    tokenCount: response.usage.input_tokens + response.usage.output_tokens
  }
}

function buildUserMessage(params: { ... }): string {
  return `
Enfant : ${params.childFirstName}, ${params.schoolGrade}
${params.contextNotes ? `Contexte : ${params.contextNotes}` : ''}
Type de situation : ${TRIGGER_LABELS[params.triggerType]}
Description du parent : ${params.description}
  `.trim()
}
```

---

## Middleware d'authentification

```typescript
// middleware.ts

import { createServerClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'

const PUBLIC_ROUTES = ['/', '/login', '/register', '/reset-password', '/legal']
const ONBOARDING_ROUTE = '/onboarding/child-profile'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Routes publiques → passer
  if (PUBLIC_ROUTES.some(route => pathname.startsWith(route))) {
    return NextResponse.next()
  }

  // Vérifier la session Supabase
  const session = await getSession(request)

  if (!session) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // Vérifier si le profil enfant existe (hors route onboarding)
  if (pathname !== ONBOARDING_ROUTE) {
    const hasChild = await checkChildExists(session.user.id)
    if (!hasChild) {
      return NextResponse.redirect(new URL(ONBOARDING_ROUTE, request.url))
    }
  }

  return NextResponse.next()
}
```

---

## Décisions techniques à valider avant le build

> Ces décisions sont signalées dans `DECISIONS.md`.

1. **Gestion des actions depuis la réponse Lumi** : les actions sont-elles parsées automatiquement depuis la réponse de Lumi (via un format JSON structuré) ou saisies manuellement dans une deuxième passe ? → Recommandation : format JSON structuré avec un second appel API ou une réponse structurée avec `tool_use`.

2. **Gestion du prompt système** : fichier `.md` lu au runtime (plus facile à modifier) ou variable d'environnement (plus sécurisé) ? → Recommandation : fichier `.md` en développement, variable d'environnement en production.

3. **Validation Zod** : utiliser Zod pour toutes les validations API Routes + formulaires → Oui, à confirmer.
