# MVP_SCOPE.md — SUIVI ÉCOLE
> Périmètre MVP strict · Version 1.0

---

## Objectif du MVP

Valider que le flux central — saisie d'une situation scolaire → réponse de Lumi → action concrète — crée une valeur réelle et perçue pour un parent d'élève du primaire.

Le MVP n'est pas une version réduite d'un produit ambitieux. C'est un produit complet sur un périmètre volontairement restreint.

---

## Règle fondamentale du MVP

> **Chaque fonctionnalité incluse doit répondre à cette question : est-ce indispensable pour qu'un parent comprenne une situation scolaire et sache quoi faire maintenant ?**

Si la réponse est "non" ou "pas forcément", la fonctionnalité est reportée.

---

## Fonctionnalités IN — MVP

### Authentification
- Inscription par email + mot de passe
- Connexion
- Déconnexion
- Réinitialisation du mot de passe (lien email)
- Consentement RGPD à l'inscription (obligatoire)

### Profil enfant
- Création d'un profil : prénom + classe (CP → CM2)
- Modification du profil
- Un seul profil enfant par compte en MVP

### Saisie de situation
- Sélection d'un type de situation via déclencheurs guidés :
  - "J'ai reçu le bulletin"
  - "L'enseignant m'a fait une remarque"
  - "Mon enfant a du mal avec quelque chose"
  - "Je veux préparer une réunion avec l'enseignant"
  - "Autre"
- Zone de saisie texte libre (description de la situation)
- Envoi vers Lumi

### Réponse de Lumi
- Affichage de la réponse : explication claire + action(s) concrète(s)
- Maximum 2 actions par réponse
- Possibilité de poser une question de suivi dans le contexte de la situation (1 niveau de suivi)
- Sauvegarde automatique de la réponse

### Actions
- Affichage des actions sous forme de "cartes" (titre + durée estimée + description)
- Marquage : À faire / Fait
- Accès aux actions en cours depuis l'accueil

### Historique
- Liste chronologique des situations passées
- Accès à une situation archivée avec sa réponse Lumi
- Statut des actions associées

### Paramètres et compte
- Modification email / mot de passe
- Suppression du compte et de toutes les données associées
- Accès aux documents légaux (CGU, Politique de confidentialité)

---

## Fonctionnalités OUT — Reportées à V1

| Fonctionnalité | Raison du report | Version cible |
|---|---|---|
| Import de document / photo de bulletin | Complexité technique OCR, non indispensable au flux principal | V1 |
| Multi-enfants | Simplifie le MVP, un seul enfant suffit pour valider | V1 |
| Notifications push | Non indispensable à la validation du flux | V1 |
| WhatsApp (rappels + résumés) | Complexité technique, non indispensable au MVP | V1 |
| Tableau de bord avec graphiques | Risque anxiogène, pas de valeur prouvée en MVP | V2 |
| Progression par matières et scoring | Hors promesse MVP, risque de dérive | V2 |
| Exercices scolaires intégrés | Hors positionnement produit | V2+ |
| Partage enseignant | Complexité et risques RGPD | V2+ |
| Accompagnement humain | Hors capacité MVP | V3 |
| Mode hors ligne | Complexité PWA, non prioritaire | V2 |
| Abonnement / paiement | À lancer uniquement après validation de l'usage | V1 |

---

## Règles anti-scope creep

Ces règles s'appliquent pendant toute la Phase 1 et la bêta. Toute exception doit être décidée explicitement dans DECISIONS.md.

- Ne pas basculer vers React Native / Expo avant validation terrain (voir DEC-001)
- Ne pas ajouter WhatsApp avant validation du flux principal
- Ne pas ajouter un tableau de bord complexe ou des graphiques
- Ne pas ajouter de scoring ou de notation scolaire
- Ne pas ajouter d'exercices ou de contenu pédagogique intégré
- Ne pas ajouter de paiement avant usage prouvé (seuils dans ROADMAP.md)
- Ne pas publier sur l'App Store ou Google Play en MVP
- Ne pas ajouter de notifications mobiles natives en MVP

---

## Fonctionnalités JAMAIS (hors positionnement)

- Diagnostic médical, psychologique ou neurodéveloppemental
- Score ou notation de l'enfant
- Comparaison avec d'autres enfants
- Partage de données avec des tiers (annonceurs, institutions)
- Recommandation de produits ou services payants tiers

---

## Contraintes de simplicité MVP

- Un écran = un objectif clair
- Lumi répond en 80 à 200 mots
- Jamais plus de 2 actions par réponse
- Le parcours complet (arrivée → première réponse Lumi) en moins de 3 minutes
- Aucun champ obligatoire au-delà de l'authentification et du prénom + classe de l'enfant
- Aucun tableau de bord complexe — liste chronologique uniquement

---

## Critères de passage de la Phase Prototype à la Phase MVP

Avant de développer le MVP complet, le prototype doit valider :

| Critère | Seuil |
|---|---|
| Compréhension de la promesse en < 30 sec | 80 % des parents testés |
| Complétion du flux principal sans aide | 80 % des parents testés |
| Utilité perçue de la réponse Lumi | 70 % des parents testés |
| Lisibilité de l'action proposée | 70 % des parents testés |
| Expérience non anxiogène | 100 % des parents testés |

Si un critère n'est pas atteint, le flux est revu avant le build. Pas d'exception.

---

## Critères de succès du MVP (bêta)

| Indicateur | Seuil cible |
|---|---|
| Activation (profil enfant créé) | 80 % des inscrits |
| Première situation saisie | 70 % des inscrits dans les 10 min |
| Retour J7 | 40 % |
| Retour J14 | 30 % |
| NPS après 4 semaines | ≥ 40 |
| Signalements d'expérience culpabilisante | 0 |

---

## Ce que le MVP NE vise PAS à prouver

- La monétisation (reportée)
- La rétention à long terme (mesurée en bêta, pas en MVP)
- La scalabilité technique (architecture préparée mais pas optimisée)
- Le modèle économique (validé après usage)
