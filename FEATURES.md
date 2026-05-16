# FEATURES.md — SUIVI ÉCOLE
> Fonctionnalités · Priorisation complète · MVP → V3 · Version 1.0

---

## Légende

| Symbole | Signification |
|---|---|
| ✅ | MVP — indispensable |
| 🔵 | V1 — post-validation MVP |
| 🟡 | V2 — après stabilisation |
| ⚪ | V3 / Plus tard |
| ❌ | Hors positionnement — jamais |

---

## Module 1 — Authentification

| # | Fonctionnalité | Priorité | Notes |
|---|---|---|---|
| F-001 | Inscription email + mot de passe | ✅ | Avec consentement RGPD obligatoire |
| F-002 | Connexion email + mot de passe | ✅ | Session persistante |
| F-003 | Réinitialisation mot de passe par email | ✅ | |
| F-004 | Déconnexion | ✅ | |
| F-005 | Connexion via Google / Apple | 🔵 | Simplifie l'accès — à évaluer en V1 |
| F-006 | Authentification à deux facteurs | ⚪ | Hors besoin MVP |

---

## Module 2 — Profil Enfant

| # | Fonctionnalité | Priorité | Notes |
|---|---|---|---|
| F-010 | Création profil enfant (prénom + classe) | ✅ | |
| F-011 | Modification profil enfant | ✅ | |
| F-012 | Notes contextuelles optionnelles | ✅ | Max 500 caractères |
| F-013 | Multi-enfants (plusieurs profils) | 🔵 | Un seul profil en MVP |
| F-014 | Photo de profil enfant | ⚪ | Pas de valeur produit claire |
| F-015 | Niveau scolaire détaillé par matière | ❌ | Dérive vers diagnostic |

---

## Module 3 — Saisie de situation

| # | Fonctionnalité | Priorité | Notes |
|---|---|---|---|
| F-020 | Sélection d'un déclencheur guidé (5 types) | ✅ | |
| F-021 | Saisie texte libre (max 500 chars) | ✅ | |
| F-022 | Sauvegarde automatique du brouillon | ✅ | Évite la perte en cas de fermeture |
| F-023 | Import d'une photo (bulletin, document) | 🔵 | Supabase Storage + OCR |
| F-024 | Analyse automatique d'un bulletin photographié | 🔵 | OCR + extraction structurée |
| F-025 | Import de fichier PDF | 🟡 | Après validation de l'import photo |
| F-026 | Dictée vocale | 🟡 | Accessibilité — à évaluer |

---

## Module 4 — Lumi (IA)

| # | Fonctionnalité | Priorité | Notes |
|---|---|---|---|
| F-030 | Génération de la réponse Lumi (explication + actions) | ✅ | Cœur du produit |
| F-031 | Affichage structuré (explication + cartes action) | ✅ | |
| F-032 | Question de suivi dans le contexte (1 niveau) | ✅ | |
| F-033 | Filtre de modération (termes interdits) | ✅ | Sécurité produit |
| F-034 | Message de fallback en cas d'erreur ou modération | ✅ | |
| F-035 | Signalement d'une réponse insatisfaisante | ✅ | Bouton "Cette réponse ne m'a pas aidé" |
| F-036 | Multi-tours illimités avec Lumi | 🔵 | Évaluer l'usage réel avant d'ouvrir |
| F-037 | Résumé de session généré par Lumi | 🟡 | Valeur à prouver |
| F-038 | Suggestions proactives de situations | 🟡 | "Début d'année scolaire — pensez à…" |
| F-039 | Mode conversation libre avec Lumi | ❌ | Dérive vers chatbot généraliste |

---

## Module 5 — Actions

| # | Fonctionnalité | Priorité | Notes |
|---|---|---|---|
| F-040 | Affichage des actions en cartes | ✅ | Titre + durée + description |
| F-041 | Marquage action : À faire / Fait | ✅ | |
| F-042 | Démarquage (revenir sur un statut) | ✅ | |
| F-043 | Actions en cours visibles depuis l'accueil | ✅ | |
| F-044 | Rappel action non faite (push) | 🔵 | Dépend des notifications push |
| F-045 | Rappel action non faite (WhatsApp) | 🔵 | Dépend de l'intégration WhatsApp |
| F-046 | Bibliothèque d'actions pré-construites | 🟡 | Risque de généricité — à évaluer |
| F-047 | Partage d'une action avec l'autre parent | 🟡 | |

---

## Module 6 — Historique et suivi

| # | Fonctionnalité | Priorité | Notes |
|---|---|---|---|
| F-050 | Liste chronologique des situations | ✅ | |
| F-051 | Consultation d'une situation archivée | ✅ | Avec réponse Lumi et actions |
| F-052 | Mise à jour des actions depuis l'historique | ✅ | |
| F-053 | Résumé narratif "la semaine dernière" | 🔵 | Favorise la rétention |
| F-054 | Recherche dans l'historique | 🟡 | Pertinent à partir de 20+ situations |
| F-055 | Tableau de bord progression (graphiques) | 🟡 | Risque anxiogène — format à définir |
| F-056 | Rapport mensuel PDF | ⚪ | |
| F-057 | Scoring de progression par matière | ❌ | Hors positionnement, anxiogène |

---

## Module 7 — Notifications

| # | Fonctionnalité | Priorité | Notes |
|---|---|---|---|
| F-060 | Notifications push (opt-in) | 🔵 | Rétention J7 et J14 |
| F-061 | Rappel hebdomadaire | 🔵 | "Avez-vous une situation à partager ?" |
| F-062 | Rappel action non faite (J+3) | 🔵 | |
| F-063 | Notification début d'année scolaire | 🟡 | Saisonnalité septembre |
| F-064 | Notifications WhatsApp | 🔵 | Via WHATSAPP_INTEGRATION.md |

---

## Module 8 — WhatsApp

| # | Fonctionnalité | Priorité | Notes |
|---|---|---|---|
| F-070 | Opt-in WhatsApp (numéro + confirmation OTP) | 🔵 | |
| F-071 | Résumé hebdomadaire WhatsApp | 🔵 | |
| F-072 | Rappel action non faite WhatsApp | 🔵 | |
| F-073 | Réponse rapide Oui/Non par WhatsApp | 🔵 | Mise à jour statut action |
| F-074 | Désinscription WhatsApp par "STOP" | 🔵 | Obligatoire |
| F-075 | Réponse Lumi complète par WhatsApp | ❌ | Données sensibles, risque de confusion |
| F-076 | Création de situation par WhatsApp | ⚪ | Complexe, à évaluer après usage |

---

## Module 9 — Paramètres et compte

| # | Fonctionnalité | Priorité | Notes |
|---|---|---|---|
| F-080 | Modification email | ✅ | Avec confirmation |
| F-081 | Modification mot de passe | ✅ | |
| F-082 | Suppression du compte | ✅ | Obligatoire RGPD |
| F-083 | Accès CGU et politique de confidentialité | ✅ | Obligatoire légalement |
| F-084 | Gestion des consentements | ✅ | RGPD |
| F-085 | Export des données personnelles | 🔵 | Droit à la portabilité RGPD |
| F-086 | Gestion des préférences de notification | 🔵 | |
| F-087 | Gestion opt-in WhatsApp | 🔵 | |
| F-088 | Langue (FR uniquement MVP) | 🟡 | |

---

## Module 10 — Monétisation

| # | Fonctionnalité | Priorité | Notes |
|---|---|---|---|
| F-090 | Freemium : N situations gratuites/mois | 🔵 | À définir après validation usage |
| F-091 | Abonnement mensuel | 🔵 | Via Stripe |
| F-092 | Abonnement annuel (avec remise) | 🔵 | |
| F-093 | Période d'essai gratuite | 🔵 | |
| F-094 | Parrainage / code ami | 🟡 | Après base utilisateurs établie |
| F-095 | Plan famille (multi-enfants inclus) | 🟡 | |

---

## Fonctionnalités hors positionnement (jamais)

| Fonctionnalité | Raison |
|---|---|
| Exercices scolaires et devoirs guidés | Hors positionnement parental |
| Diagnostic d'apprentissage (dyslexie, TDAH, etc.) | Danger médical et éthique |
| Comparaison entre enfants | Anxiogène, inutile |
| Score ou note de l'enfant | Dérive vers carnet de notes |
| Interface dédiée aux enseignants | Hors cible |
| Partage de données avec des annonceurs | Hors éthique produit |
| IA générative non contextualisée (mode libre) | Dérive chatbot généraliste |
