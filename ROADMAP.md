# ROADMAP.md — SUIVI ÉCOLE
> Roadmap produit · Phases · Jalons · Critères de passage · Version 1.0

---

## Vue d'ensemble

```
Phase 0 — Cadrage                    [TERMINÉ]
Phase 1 — PWA mobile-first Next.js   [EN COURS]
Phase 2 — Bêta parents               [À venir]
Phase 3 — Validation usage           [À venir]
Phase 4 — React Native / Expo ?      [Conditionnel — voir DEC-001]
Phase 5 — V1 (fonctionnalités +)     [À venir]
Phase 6 — Monétisation               [À venir]
Phase 7 — Extension                  [Vision]
```

> La Phase 4 n'est pas garantie. Elle est déclenchée uniquement si les données terrain de la Phase 3 remplissent les conditions définies dans DEC-001.

---

## Phase 0 — Cadrage
**Statut : Terminé**

### Objectif
Définir la vision produit, l'architecture et le périmètre avant toute ligne de code.

### Livrables
- [x] PRODUCT_VISION.md
- [x] PROJECT.md
- [x] MVP_SCOPE.md
- [x] AI_BEHAVIOR.md
- [x] UX_FLOW.md
- [x] USER_STORIES.md
- [x] DATA_MODEL.md
- [x] TECHNICAL_SPEC.md
- [x] WHATSAPP_INTEGRATION.md
- [x] SECURITY_PRIVACY.md
- [x] FEATURES.md
- [x] ROADMAP.md
- [x] BACKLOG.md
- [x] DECISIONS.md
- [x] KNOWLEDGE_BASE.md
- [x] PROMPTS.md

### Critère de sortie
Tous les fichiers de cadrage validés par le fondateur.

---

## Phase 1 — PWA mobile-first Next.js
**Statut : En cours**

### Objectif
Développer une version web mobile-first simple, rapide et testable. Valider le flux principal avec de vrais parents.

### Périmètre
- Onboarding parent (inscription + connexion)
- Création profil enfant (prénom + classe)
- Saisie d'une situation scolaire (déclencheur + texte libre)
- Réponse Lumi (explication + actions concrètes)
- Historique minimal
- Paramètres et consentements RGPD

### Format
Mini-app Next.js avec appel API Lumi réel. Pas de Figma — test authentique de Lumi obligatoire.

### Tests utilisateurs Phase 1

- **Nombre** : 5 minimum, 10 idéal
- **Format** : présentiel ou appel vidéo avec partage d'écran

### Critères de passage à la Phase 2

| Critère | Seuil requis |
|---|---|
| Compréhension de la promesse en < 30 sec | ≥ 80 % |
| Complétion du flux sans aide | ≥ 80 % |
| Réponse Lumi jugée utile | ≥ 70 % |
| Action jugée faisable | ≥ 70 % |
| Expérience non anxiogène | 100 % |

---

## Phase 2 — Build MVP
**Durée estimée : 6 à 8 semaines**

### Objectif
Construire l'application complète sur le périmètre MVP défini dans `MVP_SCOPE.md`.

### Ordre de développement

**Semaines 1-2 : Infrastructure**
- Setup Next.js + TypeScript + Tailwind + shadcn/ui
- Configuration Supabase (schéma, RLS, auth)
- Variables d'environnement
- Middleware d'authentification
- Déploiement initial sur Vercel (CI/CD)

**Semaines 3-4 : Flux principal**
- Landing page
- Inscription / Connexion
- Création profil enfant
- Saisie de situation (déclencheur + texte libre)
- Intégration Lumi (appel API + affichage)
- Cartes action + marquage

**Semaines 5-6 : Complétion MVP**
- Accueil avec états (vide / avec situations)
- Historique des situations
- Réponse de suivi Lumi
- Paramètres et compte
- Suppression de compte (RGPD)

**Semaines 7-8 : Stabilisation**
- Tests du corpus Lumi (15 situations)
- Test utilisateur avec 3 à 5 parents
- Corrections et optimisations mobile
- Préparation bêta

### Critères de sortie Phase 2

- L'application est déployée et accessible via URL
- Le flux principal fonctionne de bout en bout
- Les 15 situations tests produisent des réponses conformes
- Aucun terme interdit détecté dans les réponses de test
- La suppression de compte fonctionne et supprime toutes les données

---

## Phase 3 — Bêta parents
**Durée estimée : 4 à 6 semaines**

### Objectif
Tester avec 20 à 50 familles réelles, mesurer l'usage réel et itérer.

### Critères d'inclusion bêta
- Parent d'au moins un enfant en primaire (CP → CM2)
- Accepte de donner un retour régulier
- Utilise un smartphone comme appareil principal

### Métriques bêta à suivre

| Métrique | Fréquence de mesure | Outil |
|---|---|---|
| Nombre de situations créées | Hebdomadaire | Supabase Dashboard |
| Taux de complétion du flux | Hebdomadaire | Logs |
| Retour J7 | Cohorte hebdomadaire | Supabase |
| Retour J14 | Cohorte hebdomadaire | Supabase |
| Actions marquées comme faites | Hebdomadaire | Supabase |
| Signalements de réponse | Quotidien | Table flagged |
| NPS (survey) | Fin de bêta | Tally ou Typeform |

### Livrables Phase 3
- Rapport d'apprentissage bêta
- Liste des frictions identifiées
- Décision sur les ajustements prioritaires pour V1
- **Décision go/no-go React Native** (voir DEC-001)

---

## Phase 3 — Validation usage
**Durée estimée : 4 à 6 semaines après bêta**

### Objectif
Décider sur preuves terrain. Pas d'intuition, pas d'hypothèse — données réelles.

### Critères de passage validés

| Critère | Seuil |
|---|---|
| Parents comprennent le produit | ≥ 80 % |
| Complétion du premier parcours | ≥ 80 % |
| Lumi jugé utile | ≥ 70 % |
| Retour J7 | ≥ 40 % |
| Retour J14 | ≥ 30 % |
| NPS | ≥ 40 |
| Usage mobile majoritaire | ≥ 80 % |
| Demande de rappels / notifications | À mesurer |

### Livrable
Rapport de décision : go V5 Web + go/no-go React Native Phase 4.

---

## Phase 4 — React Native / Expo (conditionnel)
**Déclencheur : conditions DEC-001 remplies**

### Objectif
App iOS/Android native uniquement si les données de Phase 3 le justifient.

### Conditions de déclenchement (voir DEC-001)
- Rétention suffisante prouvée
- Besoin fort de notifications natives
- Usage mobile > 80 %
- Demande utilisateur claire et documentée
- MVP web validé sur tous les critères

### Si Phase 4 non déclenchée
Passer directement à Phase 5 (V1 fonctionnalités) sans React Native.

---

## Phase 5 — V1 (fonctionnalités +)
**Durée estimée : 6 à 8 semaines**

### Fonctionnalités V1 (selon retours bêta)

**Prioritaires (quasi-certains)**
- Import de photo de bulletin (OCR)
- Multi-enfants
- Notifications push (Web Push)
- WhatsApp opt-in et résumés hebdomadaires
- Résumé narratif "la semaine dernière"

**Conditionnels (selon retours bêta)**
- Export des données (RGPD)
- Connexion Google / Apple
- Rappels personnalisés

---

## Phase 6 — Monétisation
**Prérequis : 500 utilisateurs actifs mensuels + NPS ≥ 40**

### Modèle envisagé

**Freemium avec abonnement**

| Plan | Contenu | Prix envisagé |
|---|---|---|
| Gratuit | 3 situations/mois, 1 enfant, historique 3 mois | 0 € |
| Premium | Illimité, multi-enfants, WhatsApp, rappels, historique complet | 4,99 €/mois ou 39,99 €/an |

> **Hypothèse** : Ces prix sont indicatifs. À valider par un test de willingness-to-pay auprès des utilisateurs bêta avant implémentation.

---

## Phase 7 — Extension
**Horizon : 12 à 18 mois post-lancement**

### Pistes à explorer (non décidées)

- Extension au collège (6ème → 3ème)
- Accompagnement humain optionnel
- Partenariats institutionnels
- Internationalisation (Belgique, Suisse francophone)

Ces pistes ne doivent pas influencer les décisions MVP.

---

## Jalons clés

| Jalon | Phase | Critère |
|---|---|---|
| Cadrage validé | Phase 0 | Tous les fichiers Markdown validés |
| PWA testée avec parents | Phase 1 | 5 parents testés, critères atteints |
| Bêta lancée | Phase 2 | 20 familles inscrites |
| Go/no-go React Native décidé | Phase 3 | Rapport de validation terrain |
| V1 lancée | Phase 5 | Fonctionnalités V1 déployées |
| Monétisation activée | Phase 6 | 500 MAU, NPS ≥ 40 |
