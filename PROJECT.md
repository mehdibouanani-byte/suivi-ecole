# PROJECT.md — SUIVI ÉCOLE
> Fiche projet centrale · Version 1.0 · Phase 0 — Cadrage  
> Dernière mise à jour : Phase 0 — Avant développement

---

## Identité du projet

| Champ | Valeur |
|---|---|
| **Nom** | SUIVI ÉCOLE |
| **Statut** | Phase 0 — Cadrage validé, prototype à lancer |
| **Type** | Application web mobile-first (PWA) |
| **Cible** | Parents d'élèves du primaire en France (CP → CM2) |
| **Promesse** | Comprendre la situation scolaire de son enfant et savoir quoi faire maintenant |
| **Assistant IA** | Lumi — assistant parental pédagogique |

---

## Problème résolu

Un parent reçoit un bulletin, entend une remarque de l'enseignant, ou ressent une difficulté chez son enfant. Il ne sait pas quoi faire. Il n'a pas le temps de chercher. Il ne veut pas angoisser sans raison.

SUIVI ÉCOLE lui donne une explication claire et une action concrète, en moins de 2 minutes, sans jargon et sans culpabilité.

---

## Positionnement

SUIVI ÉCOLE est un **assistant parental**, pas un outil scolaire. Il parle aux parents, pas aux enseignants. Il propose des actions, pas des diagnostics. Il rassure, il n'inquiète pas.

---

## Stack technique retenue

| Couche | Technologie |
|---|---|
| Frontend | Next.js · TypeScript · Tailwind CSS · shadcn/ui |
| Backend | Next.js API Routes |
| Base de données | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| IA | API Anthropic (Claude Sonnet) |
| Stockage | Supabase Storage (V1 — import documents) |
| WhatsApp | Reporté V1 — architecture préparée |
| Déploiement | Vercel |

---

## Périmètre MVP

Le MVP couvre uniquement :
- Création de compte parent
- Profil enfant (prénom + classe)
- Saisie d'une situation scolaire
- Réponse de Lumi (explication + action concrète)
- Historique des situations
- Marquage des actions (à faire / fait)
- Paramètres compte + conformité RGPD

Tout le reste est reporté. Voir `MVP_SCOPE.md`.

---

## Documents du projet

| Fichier | Contenu | Priorité de lecture |
|---|---|---|
| `PROJECT.md` | Ce fichier — vue d'ensemble | — |
| `PRODUCT_VISION.md` | Vision produit complète, concept, positionnement | ⭐⭐⭐ |
| `MVP_SCOPE.md` | Périmètre strict du MVP | ⭐⭐⭐ |
| `AI_BEHAVIOR.md` | Comportement de Lumi, prompt système, garde-fous | ⭐⭐⭐ |
| `UX_FLOW.md` | Parcours utilisateur détaillé, écrans, états | ⭐⭐⭐ |
| `USER_STORIES.md` | Stories utilisateur priorisées | ⭐⭐ |
| `DATA_MODEL.md` | Architecture data, entités, relations | ⭐⭐⭐ |
| `TECHNICAL_SPEC.md` | Stack, structure projet, conventions | ⭐⭐⭐ |
| `WHATSAPP_INTEGRATION.md` | Architecture V1 WhatsApp (reporté MVP) | ⭐ |
| `SECURITY_PRIVACY.md` | RGPD, sécurité, données enfants | ⭐⭐⭐ |
| `FEATURES.md` | Liste priorisée des fonctionnalités | ⭐⭐ |
| `ROADMAP.md` | Phases de développement | ⭐⭐ |
| `BACKLOG.md` | Tâches ordonnées, blocs de développement | ⭐⭐⭐ |
| `DECISIONS.md` | Log des décisions structurantes + hypothèses | ⭐⭐ |
| `KNOWLEDGE_BASE.md` | Références, contraintes, contexte France | ⭐ |
| `PROMPTS.md` | Prompts prêts pour Claude Code et Claude Chat | ⭐⭐ |

---

## Règles du projet

1. **MVP strict** — aucune fonctionnalité hors périmètre sans décision explicite dans `DECISIONS.md`
2. **Lumi au centre** — chaque écran doit servir l'interaction avec Lumi ou la préparer
3. **Parent-first** — chaque décision produit répond à : "est-ce que ça aide un parent à savoir quoi faire maintenant ?"
4. **Pas de diagnostic** — jamais, sous aucun prétexte
5. **Pas de jargon scolaire** — reformuler systématiquement
6. **RGPD obligatoire** — conformité dès le MVP, données minimales
7. **Pas de sur-ingénierie** — le MVP doit être déployable par 1 à 2 développeurs

---

## Prochaine étape

**Phase 1 — Prototype fonctionnel léger**

Objectif : valider le flux principal (saisie → Lumi → action) avec de vrais parents avant de construire le MVP complet.

Format : prototype web cliquable (ou mini-app Next.js simplifiée) couvrant uniquement le parcours principal.

Critères de passage à la Phase 2 (build MVP) : voir `MVP_SCOPE.md`.
