# UX_FLOW.md — SUIVI ÉCOLE
> Parcours utilisateur · Écrans · États · Transitions · Version 1.0

---

## Principes UX fondamentaux

1. **Un écran = un objectif** — pas d'écran mixte
2. **La valeur avant le compte** — montrer un exemple avant de demander une inscription
3. **Le parent ne doit jamais se sentir perdu** — chaque écran indique où il en est et ce qui suit
4. **Mobile-first** — tous les écrans sont conçus pour une largeur de 375px minimum
5. **Lumi est central** — le flux converge toujours vers l'interaction avec Lumi
6. **Pas de cul-de-sac** — chaque état d'erreur propose une sortie claire

---

## Vue d'ensemble du flux MVP

```
[LANDING]
    ↓
[INSCRIPTION / CONNEXION]
    ↓
[CRÉATION PROFIL ENFANT]
    ↓
[ACCUEIL PARENT]
    ↓
[NOUVELLE SITUATION — Sélection déclencheur]
    ↓
[NOUVELLE SITUATION — Saisie libre]
    ↓
[CHARGEMENT LUMI]
    ↓
[RÉPONSE LUMI + ACTIONS]
    ↓
[QUESTION DE SUIVI — optionnel]
    ↓
[ACCUEIL PARENT — mise à jour]
```

---

## Flux 1 — Onboarding

### Écran 1.1 — Landing

**Objectif** : Le parent comprend la promesse en 10 secondes et veut continuer.

**Contenu** :
- Titre principal : "Comprendre la scolarité de votre enfant. Savoir quoi faire."
- Sous-titre : "SUIVI ÉCOLE vous explique simplement et vous propose une action concrète — en 2 minutes."
- Exemple animé ou statique d'une interaction Lumi (situation réelle → réponse → action)
- CTA principal : "Commencer — c'est gratuit"
- Lien secondaire : "J'ai déjà un compte"

**Émotion visée** : Soulagement, curiosité positive, confiance immédiate

**Friction à éviter** :
- Texte trop long ou trop institutionnel
- Demande de compte avant l'exemple

**Solution UX** :
- L'exemple visible sur la landing doit être réaliste (pas générique)
- Pas de carrousel de 5 fonctionnalités — 1 seule promesse

---

### Écran 1.2 — Inscription

**Objectif** : Créer un compte en moins de 30 secondes.

**Contenu** :
- Email
- Mot de passe (avec indicateur de force)
- Checkbox consentement RGPD obligatoire avec lien vers politique de confidentialité
- CTA : "Créer mon compte"
- Lien : "J'ai déjà un compte — me connecter"

**États** :
- Formulaire vide
- Formulaire en cours de saisie
- Erreur (email déjà utilisé, mot de passe trop faible)
- Chargement (après soumission)
- Succès → redirection vers 1.4

**Émotion visée** : Simplicité, rapidité

**Friction à éviter** :
- Demander le prénom, le numéro de téléphone, la date de naissance
- Confirmation de mot de passe en MVP (peut être ajouté en V1)

---

### Écran 1.3 — Connexion

**Contenu** :
- Email
- Mot de passe
- CTA : "Me connecter"
- Lien : "Mot de passe oublié"
- Lien : "Créer un compte"

**États** :
- Formulaire vide
- Erreur (identifiants incorrects)
- Chargement
- Succès → redirection vers 2.1 (accueil) ou 1.4 si premier login

---

### Écran 1.4 — Bienvenue + création profil enfant

**Objectif** : Créer le profil enfant immédiatement après l'inscription, sans friction.

**Contenu** :
- Message : "Bienvenue ! Pour que Lumi puisse vous aider, dites-nous juste deux choses sur votre enfant."
- Champ : Prénom de l'enfant
- Sélecteur : Classe (CP / CE1 / CE2 / CM1 / CM2) — boutons ou dropdown
- Champ optionnel : "Un contexte à partager ? (optionnel)" — 150 caractères max
- CTA : "Créer le profil de [prénom]" (dynamique si prénom saisi)

**États** :
- Formulaire vide
- Formulaire en cours
- Erreur (prénom manquant, classe manquante)
- Succès → redirection vers 2.1

**Friction à éviter** :
- Demander l'école, les matières, les notes, l'enseignant
- Plus de 3 champs visibles

---

## Flux 2 — Accueil parent

### Écran 2.1 — Accueil

**Objectif** : Le parent voit immédiatement ce qu'il peut faire et où en est son suivi.

**Contenu (premier accès — aucune situation)** :
- Message d'accueil : "Bonjour ! Prêt à parler de la scolarité de [prénom] ?"
- CTA principal : "+ Nouvelle situation" (bouton proéminent)
- Encart informatif léger : "Décrivez une situation, Lumi vous explique et vous propose quoi faire."

**Contenu (accès suivants)** :
- Carte "Dernière situation" : résumé en 1 ligne + date + statut des actions
- CTA principal : "+ Nouvelle situation"
- Section "Actions en cours" : liste des actions non faites
- Accès à l'historique complet (lien secondaire)

**Émotion visée** : Clarté, sentiment de continuité, envie d'agir

**Friction à éviter** :
- Tableau de bord complexe avec chiffres et graphiques
- Informations redondantes
- Trop d'éléments visuels concurrents

---

## Flux 3 — Nouvelle situation

### Écran 3.1 — Sélection du déclencheur

**Objectif** : Guider le parent vers la bonne entrée sans le bloquer.

**Contenu** :
- Titre : "Qu'est-ce qui se passe ?"
- 5 cartes cliquables :
  1. "J'ai reçu le bulletin de [prénom]"
  2. "L'enseignant m'a fait une remarque"
  3. "[Prénom] a du mal avec quelque chose"
  4. "Je veux préparer une réunion avec l'enseignant"
  5. "Autre chose"
- Chaque carte a une icône simple + titre + description en 1 ligne

**États** :
- État par défaut (aucune sélection)
- État sélectionné (carte mise en valeur)
- CTA actif uniquement après sélection : "Continuer"

**Émotion visée** : Guidé, pas perdu, compris sans effort

**Friction à éviter** :
- Trop de catégories
- Catégories trop techniques ("compétences langagières", "socle commun")

---

### Écran 3.2 — Saisie libre

**Objectif** : Le parent décrit la situation avec ses propres mots.

**Contenu** :
- Rappel du déclencheur sélectionné (petit badge en haut)
- Prompt de saisie adapté au déclencheur :
  - Bulletin → "Qu'est-ce qui vous a interpellé dans le bulletin ?"
  - Remarque enseignant → "Qu'est-ce que l'enseignant vous a dit ?"
  - Difficulté → "Qu'est-ce que vous observez ?"
  - Réunion → "Quels sont les sujets que vous voulez aborder ?"
  - Autre → "Décrivez la situation en quelques mots."
- Zone de texte (placeholder avec exemple contextuel)
- Compteur de caractères (max 500, minimum 10)
- CTA : "Envoyer à Lumi"

**États** :
- Vide
- En cours de saisie
- Prêt à envoyer
- Erreur (trop court)

**Émotion visée** : Liberté d'expression, sentiment d'être entendu

**Friction à éviter** :
- Obliger le parent à structurer sa réponse
- Champ trop petit sur mobile
- Pas de placeholder — le parent ne sait pas quoi écrire

**Note de conception** : Le placeholder doit être un exemple réaliste, pas générique. Ex : "Ex : La maîtresse m'a dit qu'il ne finit jamais ses exercices en classe."

---

## Flux 4 — Réponse Lumi

### Écran 4.1 — Chargement Lumi

**Objectif** : Faire patienter sans angoisse.

**Contenu** :
- Animation légère et rassurante (non anxiogène)
- Message : "Lumi lit votre situation…" puis "Lumi prépare une réponse pour vous…"
- Durée estimée : 3 à 8 secondes

**Friction à éviter** :
- Barre de progression qui bloque
- Spinner générique sans message
- Animation trop dramatique

---

### Écran 4.2 — Réponse Lumi

**Objectif** : Le parent lit, comprend, et sait quoi faire.

**Contenu** :
- Avatar ou icône Lumi
- Réponse en texte (80 à 200 mots, 3 blocs fluides)
- Section "Ce que vous pouvez faire" : 1 à 2 cartes action
  - Chaque carte : titre court + durée estimée + description en 2 lignes
  - Bouton sur chaque carte : "Marquer comme fait" / "À faire"
- CTA secondaire : "Poser une question à Lumi" (ouvre le suivi)
- CTA tertiaire : "Terminer" (retour accueil)

**États** :
- Réponse affichée (état principal)
- Action marquée comme faite (carte mise à jour visuellement)
- Conversation de suivi ouverte (état étendu)

**Émotion visée** : Compréhension, soulagement, envie d'agir

**Friction à éviter** :
- Réponse trop longue ou trop dense
- Actions formulées de manière vague
- Boutons trop petits sur mobile

---

### Écran 4.3 — Question de suivi (optionnel)

**Objectif** : Permettre au parent de creuser un point sans ouvrir un nouveau flux.

**Contenu** :
- Fil de conversation simple (réponse Lumi visible en haut)
- Zone de saisie : "Votre question…"
- CTA : "Envoyer"
- Réponse de suivi de Lumi (même format, même longueur)
- 1 niveau de suivi en MVP (pas de chaîne illimitée)

**Friction à éviter** :
- Transformer cet écran en chatbot ouvert
- Permettre des questions hors contexte scolaire

---

## Flux 5 — Historique

### Écran 5.1 — Liste des situations

**Contenu** :
- Liste chronologique inverse (plus récente en haut)
- Chaque item : date + déclencheur + résumé en 1 ligne + badge statut actions
- Tap → accès à la situation complète (5.2)

**Émotion visée** : Continuité, sentiment de suivi léger

---

### Écran 5.2 — Situation archivée

**Contenu** :
- Rappel de la situation saisie
- Réponse Lumi archivée
- Cartes actions avec statut actuel
- Possibilité de changer le statut d'une action

---

## Flux 6 — Paramètres

### Écran 6.1 — Paramètres

**Contenu** :
- Profil enfant (modification)
- Compte (modification email / mot de passe)
- Confidentialité (CGU, Politique de confidentialité)
- Supprimer mon compte
- Déconnexion

---

## États globaux

| État | Comportement |
|---|---|
| Non connecté | Redirection vers landing |
| Connecté sans profil enfant | Redirection vers 1.4 |
| Connecté avec profil enfant | Accueil 2.1 |
| Erreur réseau | Message d'erreur + bouton "Réessayer" |
| Erreur Lumi (timeout, API down) | Message : "Lumi n'est pas disponible pour l'instant. Réessayez dans quelques minutes." |
| Réponse Lumi bloquée (terme interdit) | Message de fallback + orientation enseignant |

---

## Navigation principale (bottom bar mobile)

| Icône | Destination |
|---|---|
| Maison | Accueil (2.1) |
| + | Nouvelle situation (3.1) |
| Horloge | Historique (5.1) |
| Personne | Paramètres (6.1) |

La bottom bar est visible sur tous les écrans post-connexion, sauf pendant le chargement Lumi et la réponse Lumi (focus total sur la lecture).
