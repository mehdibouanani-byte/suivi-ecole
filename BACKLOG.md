# BACKLOG.md — SUIVI ÉCOLE
> Backlog MVP · Blocs ordonnés · Tâches techniques · Version 1.0

---

## Conventions

**Statut** : `[ ]` À faire · `[~]` En cours · `[x]` Terminé  
**Priorité** : P0 = Bloquant · P1 = MVP · P2 = V1  
**Estimation** : XS (< 2h) · S (2-4h) · M (4-8h) · L (1-2j) · XL (2-3j)

---

## BLOC 0 — Setup et infrastructure
> Prérequis à tout développement. À compléter en 1 à 2 jours.

- [ ] P0 · M · Setup projet Next.js 14 + TypeScript strict
- [ ] P0 · S · Configuration Tailwind CSS + shadcn/ui
- [ ] P0 · S · Configuration ESLint + Prettier
- [ ] P0 · M · Création projet Supabase (développement)
- [ ] P0 · L · Exécution du schéma SQL (DATA_MODEL.md) sur Supabase dev
- [ ] P0 · M · Activation RLS + création des policies (DATA_MODEL.md)
- [ ] P0 · S · Configuration variables d'environnement (.env.local + .env.example)
- [ ] P0 · S · Installation Supabase SSR client (browser + server)
- [ ] P0 · S · Installation SDK Anthropic
- [ ] P0 · M · Déploiement initial Vercel (branche main) + variables d'env Vercel
- [ ] P0 · S · Configuration CI/CD (preview sur PR, prod sur main)
- [ ] P0 · S · Structure de dossiers conforme à TECHNICAL_SPEC.md

---

## BLOC 1 — Authentification
> Dépendance : BLOC 0. Durée estimée : 1 à 2 jours.

- [ ] P0 · M · Middleware Next.js : protection des routes authentifiées
- [ ] P0 · M · Écran Landing (promesse + exemple + CTA inscription)
- [ ] P0 · M · Écran Inscription (email + password + checkbox RGPD)
  - Validation Zod côté client + serveur
  - Gestion erreur "email déjà utilisé"
  - Enregistrement `rgpd_consent` + `rgpd_consent_at` en base
- [ ] P0 · M · Écran Connexion (email + password)
  - Gestion erreur sans préciser lequel est incorrect
- [ ] P1 · S · Écran Réinitialisation mot de passe (envoi du lien)
- [ ] P1 · S · Écran Nouveau mot de passe (après clic sur lien email)
- [ ] P0 · XS · Déconnexion (depuis paramètres)
- [ ] P0 · S · Redirection post-connexion : vers onboarding si pas de profil enfant, vers accueil sinon

---

## BLOC 2 — Profil Enfant
> Dépendance : BLOC 1. Durée estimée : 0.5 jour.

- [ ] P0 · M · Écran Onboarding création profil enfant
  - Champs : prénom (obligatoire) + classe (obligatoire, sélecteur) + contexte (optionnel, max 500 chars)
  - Validation Zod
  - Sauvegarde en base (table `children`)
  - Redirection vers accueil après création
- [ ] P1 · S · Écran Modification profil enfant (depuis paramètres)

---

## BLOC 3 — Accueil parent
> Dépendance : BLOC 2. Durée estimée : 0.5 à 1 jour.

- [ ] P0 · M · Écran Accueil — état vide (premier accès, aucune situation)
  - Message de bienvenue avec prénom de l'enfant
  - CTA "Nouvelle situation"
- [ ] P0 · M · Écran Accueil — état avec données
  - Carte "Dernière situation" (résumé + date + statut actions)
  - Section "Actions en cours" (liste des actions non faites)
  - CTA "Nouvelle situation"
  - Lien "Voir tout l'historique"
- [ ] P0 · S · Composant BottomNav (Accueil / + / Historique / Paramètres)
- [ ] P0 · XS · Composant PageHeader

---

## BLOC 4 — Saisie de situation
> Dépendance : BLOC 3. Durée estimée : 1 à 1.5 jours.

- [ ] P0 · M · Écran Sélection déclencheur
  - 5 cartes : Bulletin / Remarque enseignant / Difficulté observée / Préparer réunion / Autre
  - CTA "Continuer" actif uniquement après sélection
- [ ] P0 · M · Écran Saisie libre
  - Zone de texte avec placeholder adapté au déclencheur
  - Compteur de caractères (min 10 / max 500)
  - Validation Zod
  - CTA "Envoyer à Lumi" actif si minimum atteint
  - Sauvegarde du brouillon (localStorage ou state)
- [ ] P0 · S · Sauvegarde de la situation en base (table `school_situations`)

---

## BLOC 5 — Intégration Lumi
> Dépendance : BLOC 4. Cœur technique du MVP. Durée estimée : 2 à 3 jours.

- [ ] P0 · M · Fichier `ai/lumi-system-prompt.md` (depuis AI_BEHAVIOR.md)
- [ ] P0 · L · Route API POST `/api/lumi/analyze`
  - Vérification auth (session valide)
  - Récupération profil enfant
  - Construction du contexte (prénom + classe + contexte + déclencheur + description)
  - Appel API Anthropic (model : claude-sonnet-4-20250514, temp : 0.3, max_tokens : 400)
  - Post-traitement : filtre de modération (liste termes interdits)
  - Si terme détecté : retour message de fallback + flag
  - Sauvegarde de l'analyse en base (table `analyses`)
  - Parsing des actions depuis la réponse (voir note ci-dessous)
  - Sauvegarde des recommendations (table `recommendations`)
  - Création des action_plans (table `action_plans`, statut initial `todo`)
  - Retour : `{ analysis, recommendations }` ou erreur structurée
- [ ] P0 · M · Gestion des erreurs Lumi
  - Timeout (> 15s) → message "Lumi n'est pas disponible"
  - Erreur API Anthropic → message de fallback
  - Modération → message de fallback + orientation enseignant
- [ ] P0 · M · Écran Chargement Lumi (animation + messages progressifs)
- [ ] P0 · M · Filtre de modération (`lib/anthropic/moderation.ts`)
  - **Appliquer sur `output` uniquement** (réponse Lumi) — jamais sur l'input parent
  - Liste : `["dyslexie", "TDAH", "trouble", "diagnostic", "retard mental", "spectre autistique", "pathologie", "anormal"]`
  - `"insuffisant"` exclu de la liste technique (peut figurer dans l'input parent)

> **DEC-005 validée** : Option A (JSON structuré) retenue. Testé sur S1, S6, S11 du corpus — JSON valide, ton conforme. Voir `DECISIONS.md`.

---

## BLOC 6 — Affichage réponse Lumi et actions
> Dépendance : BLOC 5. Durée estimée : 1 à 1.5 jours.

- [ ] P0 · M · Composant LumiResponse (affichage explication)
  - Texte formaté, lisible, police large
  - Avatar Lumi
- [ ] P0 · M · Composant ActionCard
  - Titre + durée estimée + description
  - Bouton "Marquer comme fait" / état "Fait"
  - Animation de transition sur marquage
- [ ] P0 · M · Écran Réponse Lumi (assemblage)
  - Explication Lumi
  - 1 à 2 ActionCards
  - Lien "Poser une question à Lumi"
  - Bouton "Terminer" → retour accueil
- [ ] P0 · S · Route API PATCH `/api/action-plans/[id]` (mise à jour statut)
  - Vérification propriété (l'action appartient à l'utilisateur)

---

## BLOC 7 — Question de suivi
> Dépendance : BLOC 6. Durée estimée : 1 jour.

- [ ] P1 · L · Route API POST `/api/lumi/follow-up`
  - Récupération contexte complet (situation + analyse + conversation existante)
  - Construction messages history (Anthropic multi-turn)
  - Ajout de la question du parent
  - Appel API Anthropic (même config)
  - Filtre de modération
  - Sauvegarde dans `lumi_conversations`
  - Retour : réponse de suivi
- [ ] P1 · M · Composant LumiFollowUp (fil de conversation simple)
  - Zone de saisie + bouton Envoyer
  - Réponse affichée sous la question
  - 1 seul niveau de suivi en MVP

---

## BLOC 8 — Historique
> Dépendance : BLOC 6. Durée estimée : 1 jour.

- [ ] P1 · M · Écran Historique (liste chronologique)
  - Requête Supabase : situations de l'enfant, ordre DESC
  - Composant SituationCard (date + déclencheur + résumé + badge statut actions)
- [ ] P1 · M · Écran Situation archivée
  - Situation originale + réponse Lumi + actions avec statuts
  - Possibilité de modifier les statuts d'actions

---

## BLOC 9 — Paramètres et conformité RGPD
> Dépendance : BLOC 1. Durée estimée : 0.5 à 1 jour. Obligatoire avant bêta.

- [ ] P0 · M · Écran Paramètres (structure)
- [ ] P1 · S · Section Profil enfant (lien vers modification)
- [ ] P1 · S · Section Compte (modification email + mot de passe)
- [ ] P0 · M · Suppression de compte
  - Confirmation en 2 étapes
  - Route API DELETE `/api/account/delete`
  - Soft delete en base (users.deleted_at)
  - Email de confirmation
  - Test de la cascade de suppression des données enfant
- [ ] P0 · XS · Liens CGU et Politique de confidentialité
- [ ] P0 · XS · Déconnexion

---

## BLOC 10 — PWA et mobile
> Dépendance : BLOC 6+. Durée estimée : 0.5 jour.

- [ ] P1 · M · Configuration PWA (manifest.json, icons, meta tags)
- [ ] P1 · S · Test "Add to Home Screen" sur iOS et Android
- [ ] P1 · S · Optimisation viewport mobile (375px, 390px, 430px)
- [ ] P1 · XS · Empêcher le zoom sur les inputs iOS

---

## BLOC 11 — Tests et qualité
> À faire en parallèle des blocs précédents, et en phase finale.

- [ ] P0 · L · Test des 15 situations corpus (AI_BEHAVIOR.md)
  - Vérifier qu'aucune réponse ne contient de terme interdit
  - Vérifier la longueur des réponses (80 à 200 mots)
  - Vérifier la structure (explication + actions)
  - Vérifier le ton
- [ ] P0 · M · Test de la suppression de compte (cascade complète)
- [ ] P0 · M · Test des politiques RLS (tentative d'accès aux données d'un autre user)
- [ ] P1 · M · Test utilisateur avec 3 à 5 parents (avant bêta)
- [ ] P1 · S · Vérification que les clés API ne sont pas exposées côté client (audit build Vercel)
- [ ] P1 · M · Test mobile (iOS Safari + Android Chrome)

---

## BLOC 12 — Préparation bêta
> À compléter avant ouverture de la bêta.

- [ ] P1 · S · Domaine et DNS configuré
- [ ] P1 · M · CGU et Politique de confidentialité publiées (mention explicite de la transmission prénom/classe à Anthropic)
- [ ] P1 · S · Adresse email privacy@ opérationnelle
- [ ] P1 · S · Monitoring Vercel configuré (alertes d'erreur)
- [ ] P1 · XS · Stub route `/api/whatsapp/webhook` (retourne 200, sans logique)
- [ ] P1 · S · Formulaire de retour bêta (Tally ou Typeform)
- [ ] P1 · M · DPA Anthropic vérifié et signé avant lancement bêta
- [ ] P1 · S · Vérification hébergement Supabase en EU (région Frankfurt)

---

## BLOC 13 — Veille documentaire et conformité
> Tâches récurrentes — à planifier en début de chaque mois.

- [ ] P1 · XS · Vérifier nouveaux BOENJS cycles 2 et 3 (programmes, repères)
- [ ] P1 · XS · Vérifier WhatsApp Business Messaging Policy (évolutions opt-in, templates, catégories)
- [ ] P1 · XS · Vérifier pricing WhatsApp Cloud API
- [ ] P1 · XS · Vérifier changelog Meta Business Messaging
- [ ] P1 · XS · Vérifier publications CNIL sur données de mineurs
- [ ] P2 · S · Mettre à jour SOURCES_OFFICIELLES.md si une source change de statut
- [ ] P2 · S · Recalibrer le corpus de test Lumi (AI_BEHAVIOR.md) si un programme change
- [ ] P2 · M · DPA Meta à signer avant activation WhatsApp V1

---

## Backlog V1 (référence, non ordonnée)

- [ ] Import photo bulletin + OCR
- [ ] Multi-enfants
- [ ] Notifications push (service worker)
- [ ] Intégration WhatsApp (WHATSAPP_INTEGRATION.md + règles officielles Meta)
- [ ] Résumé narratif hebdomadaire
- [ ] Export données personnelles (RGPD)
- [ ] Connexion Google / Apple
- [ ] Abonnement Stripe (freemium)
- [ ] Rate limiting sur les API routes
- [ ] Page d'administration minimale (monitoring réponses Lumi)
- [ ] Templates WhatsApp soumis à Meta pour approbation
