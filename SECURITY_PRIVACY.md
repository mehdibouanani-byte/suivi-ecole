# SECURITY_PRIVACY.md — SUIVI ÉCOLE
> Sécurité · Confidentialité · RGPD · Données enfants · Version 1.0

---

## Avertissement

Ce document présente les principes et mesures de conformité recommandés pour SUIVI ÉCOLE. **Il ne constitue pas un avis juridique.** Avant le lancement, une consultation avec un avocat spécialisé en protection des données personnelles et/ou un DPO est fortement recommandée, notamment en raison du traitement de données concernant des enfants mineurs.

---

## Contexte RGPD

SUIVI ÉCOLE est une application destinée à des résidents en France. Elle traite :
- Des données personnelles d'adultes (parents) : email, comportement d'usage
- Des données indirectes concernant des enfants mineurs : prénom, classe, descriptions de situations scolaires

Ce double traitement implique des obligations renforcées au titre du RGPD (Règlement Général sur la Protection des Données) et des recommandations de la CNIL.

---

## Principes fondamentaux appliqués

| Principe RGPD | Application dans SUIVI ÉCOLE |
|---|---|
| **Minimisation des données** | Seuls prénom + classe de l'enfant sont collectés. Pas de date de naissance, pas de NOM de famille, pas d'identifiant scolaire. |
| **Finalité limitée** | Les données sont utilisées uniquement pour générer les réponses de Lumi et l'historique du parent. Pas de croisement, pas de profilage publicitaire. |
| **Consentement éclairé** | Consentement explicite à l'inscription, avec lien vers la politique de confidentialité. |
| **Droit à l'effacement** | Suppression complète du compte et de toutes les données associées disponible à tout moment depuis les paramètres. |
| **Droit d'accès** | Export des données personnelles disponible à la demande (V1 — à implémenter). |
| **Sécurité par défaut** | RLS Supabase, chiffrement en transit (HTTPS), clés API serveur uniquement. |
| **Durée de conservation limitée** | Données supprimées après 3 ans d'inactivité (avec avertissement par email). |

---

## Données collectées et traitées

### Données du compte parent (User)

| Donnée | Finalité | Base légale | Durée de conservation |
|---|---|---|---|
| Email | Authentification, communications | Contrat | Durée du compte + 30 jours après suppression |
| Mot de passe haché | Authentification | Contrat | Durée du compte |
| Date de création | Administration | Intérêt légitime | Durée du compte |
| Consentement RGPD | Preuve de consentement | Obligation légale | 5 ans |

### Données du profil enfant

| Donnée | Finalité | Base légale | Durée de conservation |
|---|---|---|---|
| Prénom de l'enfant | Personnalisation Lumi | Contrat | Durée du compte |
| Classe | Personnalisation Lumi | Contrat | Durée du compte |
| Notes contextuelles | Personnalisation Lumi (optionnel) | Contrat | Durée du compte |

> **Important** : Le prénom et la classe de l'enfant sont transmis à l'API Anthropic pour générer les réponses de Lumi. Ce point doit être explicitement mentionné dans la politique de confidentialité.

### Données des situations scolaires

| Donnée | Finalité | Base légale | Durée de conservation |
|---|---|---|---|
| Description de la situation | Génération réponse Lumi, historique | Contrat | Durée du compte |
| Réponse de Lumi | Historique du parent | Contrat | Durée du compte |
| Actions et statuts | Suivi du parent | Contrat | Durée du compte |

### Données de monitoring (anonymisées)

| Donnée | Finalité | Conservation |
|---|---|---|
| Nombre de tokens consommés | Monitoring coût API | 12 mois |
| Timestamp des appels | Monitoring performance | 12 mois |
| Signalements de réponse | Amélioration Lumi | 24 mois |

---

## Données enfants — Mesures spécifiques

SUIVI ÉCOLE traite des informations **concernant** des enfants mineurs, mais via leurs parents (responsables légaux). L'enfant n'est pas utilisateur de l'application. La CNIL recommande une vigilance renforcée sur les données de mineurs — voir `SOURCES_OFFICIELLES.md`.

### Mesures appliquées

1. **Pas de nom de famille de l'enfant** — seulement le prénom
2. **Pas de date de naissance de l'enfant** — seulement la classe
3. **Pas d'identifiant scolaire** (INE, numéro élève)
4. **Pas de données de santé ou médicales**
5. **Pas de données comportementales détaillées** au-delà de ce que le parent saisit librement
6. **Pas de partage des données enfant avec des tiers** à des fins commerciales
7. **Les données de l'enfant sont supprimées en cascade** à la suppression du compte parent
8. **Pas de scoring, de profilage pédagogique ou de recommandation automatisée à fort impact** en MVP (voir règle AIPD ci-dessous)

### Données transmises à l'API Anthropic

Le prénom de l'enfant et sa classe sont envoyés à Anthropic dans le prompt. Mesures :
- DPA (Data Processing Agreement) avec Anthropic à vérifier et signer avant tout lancement public
- Ne pas envoyer le nom de famille
- Mentionner explicitement ce traitement dans la politique de confidentialité
- Vérifier les conditions d'utilisation d'Anthropic concernant les données relatives à des enfants

> **Hypothèse** : conformité RGPD supposée sous réserve du DPA Anthropic. À confirmer avec un conseil juridique avant bêta.

### Données transmises à WhatsApp (V1)

En V1, si le canal WhatsApp est activé, les données suivantes peuvent transiter :
- Numéro de téléphone du parent (opt-in explicite requis)
- Prénom de l'enfant dans les messages de rappel
- Aucune situation scolaire, aucune réponse de Lumi, aucun nom de famille

Mesures additionnelles :
- DPA Meta à signer avant tout envoi (WhatsApp Data Processing Terms)
- Journalisation de l'opt-in WhatsApp distincte du consentement RGPD
- Minimisation stricte : messages courts avec lien vers l'app, pas de données sensibles dans le corps du message
- Opt-out immédiat et traçable

### Points à valider avec un expert RGPD avant lancement public

- [ ] Base légale retenue pour chaque traitement (contrat, intérêt légitime, consentement)
- [ ] Contenu exact de l'information parentale (politique de confidentialité)
- [ ] Durée de conservation justifiée et documentée
- [ ] DPA Anthropic signé et vérifié
- [ ] DPA Meta signé si WhatsApp V1 activé
- [ ] Vérification que Supabase est hébergé en EU (région Frankfurt)
- [ ] Politique d'authentification parent / représentant légal documentée

### Règle AIPD / DPIA

Une **Analyse d'Impact relative à la Protection des Données (AIPD / DPIA)** doit être envisagée si SUIVI ÉCOLE développe à terme :
- du scoring pédagogique
- du profilage de l'enfant ou du parent
- des recommandations automatisées à fort impact sur la scolarité

En MVP, ces fonctionnalités sont exclues (voir `MVP_SCOPE.md` — Fonctionnalités JAMAIS). L'AIPD n'est donc pas requise en MVP. Elle devra être évaluée avant tout développement de telles fonctionnalités en V2+.

---

## Sécurité technique

### Authentification

- Supabase Auth avec JWT (JSON Web Tokens)
- Sessions persistantes avec refresh tokens
- Expiration des sessions : 1 heure (access token), 30 jours (refresh token)
- Mots de passe : minimum 8 caractères, haché par Supabase (bcrypt)

### Isolation des données

- **Row Level Security (RLS)** activé sur toutes les tables Supabase
- Un utilisateur ne peut accéder qu'à ses propres données
- Policies RLS documentées dans `DATA_MODEL.md`

### Transport et stockage

- HTTPS obligatoire sur tous les endpoints
- Clé API Anthropic : serveur uniquement, jamais exposée au client
- Clé Service Role Supabase : serveur uniquement, jamais exposée au client
- Variables d'environnement sensibles : non committées, gérées via Vercel Environment Variables

### API Routes

- Vérification de session sur chaque route API protégée
- Validation des inputs avec Zod (prévention injection)
- Vérification de propriété des données avant toute opération (l'utilisateur ne peut pas accéder aux données d'un autre)
- Rate limiting à implémenter (Vercel Edge Middleware — V1)

### Headers de sécurité (Next.js)

```typescript
// next.config.ts
const securityHeaders = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  {
    key: 'Content-Security-Policy',
    value: "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self' https://*.supabase.co https://api.anthropic.com"
  }
]
```

---

## Documents légaux obligatoires

Les documents suivants doivent être rédigés et accessibles **avant tout lancement**, y compris bêta :

### 1. Conditions Générales d'Utilisation (CGU)

À inclure :
- Objet du service
- Conditions d'accès (être parent d'un élève du primaire)
- Responsabilités de l'utilisateur
- Responsabilités de SUIVI ÉCOLE
- Limitation de responsabilité (**Lumi ne fournit pas de conseil médical ou diagnostique**)
- Modification du service
- Résiliation

### 2. Politique de Confidentialité

À inclure :
- Identité du responsable de traitement
- Données collectées et finalités
- Mention explicite de la transmission du prénom/classe à l'API Anthropic
- Droits des utilisateurs (accès, rectification, effacement, portabilité, opposition)
- Durées de conservation
- Coordonnées de contact pour les demandes RGPD
- Mention de la CNIL comme autorité de contrôle

### 3. Mentions légales

Standard, à adapter selon la structure juridique choisie.

---

## Droits des utilisateurs — Procédures

| Droit | Délai légal | Implémentation |
|---|---|---|
| Droit d'accès | 1 mois | Email à une adresse dédiée (MVP) / Export automatique (V1) |
| Droit de rectification | 1 mois | Interface paramètres (MVP) |
| Droit à l'effacement | 1 mois (immédiat si possible) | Suppression de compte depuis les paramètres (MVP) |
| Droit à la portabilité | 1 mois | Email à une adresse dédiée (MVP) / Export JSON (V1) |
| Droit d'opposition | Immédiat | Email à une adresse dédiée |

---

## Suppression de compte — Processus technique

```
1. Utilisateur confirme la suppression dans les paramètres
2. Soft delete : users.deleted_at = now()
3. Toutes les données actives sont immédiatement inaccessibles (RLS)
4. Email de confirmation de suppression envoyé
5. Job CRON (toutes les nuits) : supprime définitivement les enregistrements avec deleted_at < now() - 30 days
   → Cascade sur : children, school_situations, analyses, recommendations, action_plans, lumi_conversations
6. Exception : les données de consentement RGPD sont conservées 5 ans (obligation légale)
```

---

## Checklist de conformité avant lancement bêta

- [ ] CGU rédigées et accessibles
- [ ] Politique de confidentialité rédigée et accessible
- [ ] Mentions légales publiées
- [ ] Consentement RGPD actif à l'inscription (case à cocher obligatoire)
- [ ] Suppression de compte fonctionnelle et testée
- [ ] RLS activé et testé sur toutes les tables
- [ ] Clés API non exposées côté client (vérification via audit du build)
- [ ] HTTPS forcé sur tous les endpoints
- [ ] DPA (Data Processing Agreement) vérifié avec Anthropic
- [ ] Adresse email de contact RGPD opérationnelle (ex: privacy@suiviecole.fr)
- [ ] Délai de rétention des données documenté et implémenté
