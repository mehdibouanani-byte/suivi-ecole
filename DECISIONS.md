# DECISIONS.md — SUIVI ÉCOLE
> Log des décisions · Hypothèses · Arbitrages · Version 1.0

---

## Format

```
### DEC-XXX — [Titre]
Date : Phase X
Statut : Validée | En attente | Hypothèse | Révisée
Décideur : Fondateur / Équipe produit / À valider

Contexte : Pourquoi cette décision s'est posée.
Décision : Ce qui a été décidé.
Alternatives considérées : Ce qui a été écarté et pourquoi.
Impact : Ce que ça change dans le projet.
Hypothèse sous-jacente : Ce qui doit être vrai pour que cette décision tienne.
Révision si : Condition dans laquelle cette décision doit être remise en cause.
```

---

## Décisions validées

### DEC-001 — Stratégie progressive PWA → React Native conditionnel
**Date** : Phase 0 (mise à jour Phase 1)  
**Statut** : Validée  
**Décideur** : Fondateur

**Contexte** : Choisir entre une PWA et une application native (React Native / Expo), et définir si ce choix est définitif ou progressif.

**Décision** : Stratégie en 4 phases.
- Phase 1 : PWA mobile-first avec Next.js
- Phase 2 : Bêta parents (20 à 50 familles)
- Phase 3 : Validation de l'usage sur preuves terrain
- Phase 4 : React Native / Expo uniquement si les données de bêta le justifient

La priorité du MVP n'est pas de publier une app native iOS/Android, mais de valider la promesse, le parcours parent, la qualité de Lumi et la rétention.

**Alternatives considérées** :
- React Native dès le MVP : rejeté — deux codebases, complexité accrue, validation App Store/Play Store, investissement non justifié avant preuve d'usage.
- Flutter : rejeté — même raison, stack sans synergie avec Next.js.
- Builder no-code : rejeté — limitations pour l'intégration Anthropic et le contrôle du prompt Lumi.

**Exclusions MVP explicites** : React Native, Flutter, publication App Store, publication Google Play, notifications mobiles natives, WhatsApp complet, paiements, marketplace, accompagnement humain.

**Préparation future** : L'architecture doit exposer une couche service réutilisable (logique métier isolée, services Lumi et WhatsApp séparés) pour faciliter une éventuelle migration ou complétion React Native.

**Impact** : Développement plus rapide, stack unique, déploiement Vercel immédiat. Web Push API disponible mais limitée sur iOS Safari < 16.4 — notifications natives repoussées à Phase 4 si React Native validé.

**Conditions de passage à la Phase 4 (React Native)** :
- Rétention J30 suffisante (seuil à définir en bêta)
- Besoin fort de notifications natives exprimé par les utilisateurs
- Usage mobile très majoritaire (> 80 %)
- Demande utilisateur claire et documentée
- MVP web validé sur tous les critères de MVP_SCOPE.md

**Révision si** : Les conditions ci-dessus sont remplies après la Phase 3.

---

### DEC-002 — Supabase comme plateforme backend unique
**Date** : Phase 0  
**Statut** : Validée  
**Décideur** : Fondateur

**Contexte** : Choisir la stack backend (base de données, auth, stockage).

**Décision** : Supabase (PostgreSQL + Auth + Storage + RLS).

**Alternatives considérées** :
- Firebase : rejeté — NoSQL moins adapté à un schéma relationnel, RGPD plus complexe (data center EU à configurer explicitement).
- PlanetScale + Auth.js : rejeté — plus de pièces à assembler, pas de RLS natif.
- Prisma + Neon : rejeté — plus de configuration pour le MVP.

**Impact** : Simplicité d'implémentation, RLS natif, Storage pour V1 (bulletins), dashboard Supabase pour le monitoring.

**Hypothèse** : Le plan Supabase gratuit ou Pro suffit pour le MVP et la bêta (< 50 000 requêtes/mois).

**Révision si** : Contraintes RGPD identifiées sur la localisation des données Supabase (vérifier que le projet est hébergé en EU).

---

### DEC-003 — Claude Sonnet comme modèle Lumi
**Date** : Phase 0  
**Statut** : Validée  
**Décideur** : Fondateur

**Contexte** : Choisir le modèle Anthropic pour Lumi.

**Décision** : `claude-sonnet-4-20250514` — rapport qualité/coût optimal pour des réponses courtes et contrôlées.

**Alternatives considérées** :
- Claude Opus : meilleure qualité, coût 5x supérieur — non justifié pour des réponses de 200 mots.
- Claude Haiku : moins cher, qualité suffisante en théorie — risque de réponses moins nuancées sur des sujets sensibles (enfants, école).

**Impact** : Coût estimé ~0,003$ par réponse (400 tokens output + contexte input ~500 tokens). À surveiller en bêta.

**Hypothèse** : La qualité de Sonnet est suffisante pour produire des réponses conformes au tone of voice Lumi avec un prompt système bien calibré.

**Révision si** : Réponses de faible qualité persistantes malgré le prompt système, ou coût API devenant bloquant.

---

### DEC-004 — Un seul profil enfant en MVP
**Date** : Phase 0  
**Statut** : Validée  
**Décideur** : Fondateur

**Contexte** : Décider si le MVP gère plusieurs enfants par compte parent.

**Décision** : Un seul profil enfant par compte en MVP.

**Alternatives considérées** :
- Multi-enfants dès le MVP : rejeté — complexité UX (switcher entre profils), complexité de données, pas nécessaire pour valider le flux principal.

**Impact** : Simplification de l'UX et du code. La contrainte est applicative (pas en base de données), ce qui facilite la migration vers multi-enfants en V1.

**Hypothèse** : La majorité des parents testeurs ont un enfant en primaire ou testent avec un seul enfant.

**Révision si** : Retour fréquent en bêta de parents qui abandonnent l'application parce qu'ils ont plusieurs enfants du primaire.

---

### DEC-005 — Réponse Lumi en JSON structuré (Option A)
**Date** : Phase 0 — validée Phase 1  
**Statut** : Validée  
**Décideur** : Fondateur

**Contexte** : Comment extraire les actions concrètes de la réponse de Lumi pour les afficher en cartes distinctes ?

**Décision** : Réponse Lumi en JSON structuré retenue pour le MVP.
```json
{
  "explanation": "Texte de l'explication (80-160 mots)",
  "actions": [
    {
      "title": "Titre court de l'action",
      "description": "Description en 2-3 phrases",
      "estimated_duration": "5 à 10 minutes"
    }
  ]
}
```

**Test** : Validé sur 3 situations du corpus (S1 bulletin vague, S6 pleurs école, S11 bulletin mauvais). JSON valide, ton conforme, aucun terme interdit généré, aucun diagnostic.

**Réserve** : Le filtre de modération doit être appliqué **uniquement sur la réponse générée par Lumi**, jamais sur le message saisi par le parent. Le message parent peut contenir des termes issus d'un bulletin (ex : "insuffisant") — appliquer le filtre sur l'input déclencherait des faux positifs.

**Alternatives écartées** :
- Option B — Texte libre + parsing : moins fiable.
- Option C — Deux appels API : double coût, double latence.

**Révision si** : JSON invalide de manière répétée en production → fallback vers Option B avec parsing robuste.

---

### DEC-006 — Prompt système Lumi dans un fichier .md lu au runtime
**Date** : Phase 0  
**Statut** : Hypothèse — à valider  
**Décideur** : À confirmer

**Contexte** : Stocker et charger le prompt système de Lumi.

**Décision provisoire** :
- Développement : fichier `ai/lumi-system-prompt.md`, lu avec `fs.readFileSync`
- Production : variable d'environnement Vercel `LUMI_SYSTEM_PROMPT` (plus sécurisé, pas de lecture de fichier en runtime serverless)

**Impact** : En développement, les modifications du prompt ne nécessitent pas de redéploiement. En production, une mise à jour du prompt nécessite un nouveau déploiement (acceptable).

**Révision si** : Besoin de modifier le prompt en production sans redéploiement (dans ce cas, envisager un stockage en Supabase avec hot-reload).

---

### DEC-007 — WhatsApp exclu du MVP, architecture préparée
**Date** : Phase 0  
**Statut** : Validée  
**Décideur** : Fondateur

**Contexte** : Intégrer ou non WhatsApp dans le MVP.

**Décision** : WhatsApp exclu du MVP. L'architecture V1 est documentée dans `WHATSAPP_INTEGRATION.md`. Les colonnes de données sont préparées dans `user_preferences`. Un stub de route webhook est créé sans logique.

**Impact** : Réduction significative de la complexité MVP. Pas de dépendance à WhatsApp Business API, Twilio ou équivalent pour le lancement.

**Révision si** : Tests utilisateurs Phase 1 révèlent que l'absence de rappel WhatsApp est un frein majeur à l'adoption.

---

### DEC-008 — Pas de monétisation en MVP
**Date** : Phase 0  
**Statut** : Validée  
**Décideur** : Fondateur

**Contexte** : Décider si le MVP inclut un système de paiement.

**Décision** : Aucune monétisation en MVP. L'application est gratuite et sans limite pendant la phase bêta.

**Prérequis à la monétisation** : 500 utilisateurs actifs mensuels + NPS ≥ 40.

**Hypothèse** : Valider l'usage et la valeur avant de monétiser évite de freiner l'adoption avec une friction de paiement prématurée.

---

### DEC-009 — Base documentaire officielle comme référence de calibrage de Lumi
**Date** : Phase 1  
**Statut** : Validée  
**Décideur** : Fondateur

**Contexte** : Définir les sources sur lesquelles Lumi s'appuie pour contextualiser les situations scolaires.

**Décision** : La base documentaire officielle définie dans `SOURCES_OFFICIELLES.md` est la référence de calibrage de Lumi. Hiérarchie : programmes BOENJS en vigueur (2024 cycle 2, 2025 cycle 3) > socle commun > repères annuels 2019 (avec prudence) > guides Éduscol.

**Règle d'application** : les repères et attendus de 2019 sont marqués `obsolete_a_verifier` pour le français et les mathématiques. Lumi ne présente jamais un guide comme une norme. Lumi signale l'incertitude documentaire plutôt que d'inventer.

**Règle CM2 2025-2026** : le programme cycle 3 2025 ne s'applique pas au CM2 avant la rentrée 2026-2027. Lumi doit utiliser l'ancien cadre pour le CM2 en 2025-2026.

**Impact** : `AI_BEHAVIOR.md` et `KNOWLEDGE_BASE.md` mis à jour. `SOURCES_OFFICIELLES.md` créé. Veille documentaire mensuelle ajoutée au `BACKLOG.md`.

---
**Date** : Phase 0  
**Statut** : Validée  
**Décideur** : Fondateur

**Contexte** : Décider si le MVP inclut un système de paiement.

**Décision** : Aucune monétisation en MVP. L'application est gratuite et sans limite pendant la phase bêta.

**Prérequis à la monétisation** : 500 utilisateurs actifs mensuels + NPS ≥ 40.

**Hypothèse** : Valider l'usage et la valeur avant de monétiser évite de freiner l'adoption avec une friction de paiement prématurée.

---

## Hypothèses non encore validées

| Hypothèse | Risque si fausse | Validation prévue |
|---|---|---|
| Les parents sauront quoi écrire dans le champ libre | Abandon à l'étape de saisie | Test utilisateur Phase 1 |
| La réponse de Lumi est perçue comme utile (pas générique) | Abandon après première utilisation | Test utilisateur Phase 1 + bêta |
| L'expérience n'est pas anxiogène | Critère de confiance irréparable | Test utilisateur Phase 1 |
| Le prénom seul suffit pour personnaliser (pas le nom complet) | Réponses trop impersonnelles | Test utilisateur Phase 1 |
| Claude Sonnet produit des JSON valides de manière fiable | Bugs de parsing en production | Tests corpus Phase 2 |
| Supabase est hébergé en EU (conformité RGPD) | Risque de non-conformité | À vérifier lors du setup Supabase |
| Anthropic offre des garanties RGPD suffisantes | Risque légal | À vérifier avec conseil juridique |
| Le plan Supabase Pro suffit pour la bêta | Performance dégradée | À monitorer dès la bêta |

---

## Décisions à prendre avant le build

| Décision | Délai | Notes |
|---|---|---|
| Confirmer Option A (JSON structuré) pour Lumi | Avant BLOC 5 | Tester sur quelques situations manuellement d'abord |
| Confirmer l'hébergement Supabase en EU | Avant setup | Paramètre de région à la création du projet |
| Vérifier le DPA Anthropic | Avant bêta | Vérifier conditions d'utilisation API pour données d'enfants |
| Choisir fournisseur WhatsApp pour V1 | Avant V1 | Twilio vs WhatsApp Cloud API — voir WHATSAPP_INTEGRATION.md |
| Définir la limite freemium (N situations/mois) | Avant V1 | À valider par willingness-to-pay survey en bêta |
