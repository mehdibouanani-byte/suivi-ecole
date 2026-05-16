# USER_STORIES.md — SUIVI ÉCOLE
> Stories utilisateur · Priorisées MVP · Version 1.0

---

## Format

```
En tant que [rôle]
Je veux [action]
Afin de [bénéfice]

Critères d'acceptation :
- [ ] Critère 1
- [ ] Critère 2
```

Priorité : **P0** = bloquant MVP · **P1** = MVP complet · **P2** = V1 · **P3** = V2+

---

## BLOC 1 — Authentification

### US-001 · Inscription par email
**Priorité : P0**

En tant que nouveau parent  
Je veux créer un compte avec mon email et un mot de passe  
Afin d'accéder à l'application et sauvegarder mes données

Critères d'acceptation :
- [ ] Le formulaire contient email + mot de passe + case RGPD
- [ ] La case RGPD est obligatoire — l'inscription est bloquée sans consentement
- [ ] Un email déjà utilisé affiche un message d'erreur clair
- [ ] Le mot de passe doit faire minimum 8 caractères
- [ ] Après inscription, le parent est redirigé vers la création du profil enfant

---

### US-002 · Connexion
**Priorité : P0**

En tant que parent existant  
Je veux me connecter avec mon email et mon mot de passe  
Afin d'accéder à mon compte et retrouver mes données

Critères d'acceptation :
- [ ] Identifiants incorrects → message d'erreur sans préciser lequel est faux (sécurité)
- [ ] Connexion réussie → redirection vers l'accueil
- [ ] Session persistante sur mobile (pas de reconnexion à chaque visite)

---

### US-003 · Réinitialisation du mot de passe
**Priorité : P1**

En tant que parent  
Je veux recevoir un lien de réinitialisation par email  
Afin de pouvoir accéder à mon compte si j'ai oublié mon mot de passe

Critères d'acceptation :
- [ ] Lien envoyé par email dans les 2 minutes
- [ ] Lien valide 24h
- [ ] Après réinitialisation, redirection vers la connexion

---

### US-004 · Déconnexion
**Priorité : P1**

En tant que parent  
Je veux pouvoir me déconnecter  
Afin de protéger mon compte si je partage mon appareil

Critères d'acceptation :
- [ ] Option de déconnexion accessible depuis les paramètres
- [ ] Après déconnexion, redirection vers la landing

---

## BLOC 2 — Profil Enfant

### US-010 · Création du profil enfant
**Priorité : P0**

En tant que parent nouvellement inscrit  
Je veux créer un profil pour mon enfant avec son prénom et sa classe  
Afin que Lumi puisse me donner des réponses adaptées à son âge

Critères d'acceptation :
- [ ] Champs obligatoires : prénom + classe
- [ ] Classes disponibles : CP, CE1, CE2, CM1, CM2
- [ ] Champ optionnel : notes contextuelles (max 150 caractères)
- [ ] Profil créé → redirection vers l'accueil
- [ ] Un seul profil enfant en MVP

---

### US-011 · Modification du profil enfant
**Priorité : P1**

En tant que parent  
Je veux modifier le profil de mon enfant (prénom, classe, contexte)  
Afin de le maintenir à jour (changement de classe en début d'année, etc.)

Critères d'acceptation :
- [ ] Accessible depuis les paramètres
- [ ] Modifications sauvegardées immédiatement
- [ ] Confirmation visuelle de la modification

---

## BLOC 3 — Saisie de situation

### US-020 · Sélection d'un déclencheur
**Priorité : P0**

En tant que parent  
Je veux choisir le type de situation parmi une liste guidée  
Afin que Lumi comprenne le contexte de ma question sans que j'aie à tout expliquer

Critères d'acceptation :
- [ ] 5 déclencheurs disponibles : Bulletin / Remarque enseignant / Difficulté observée / Préparer une réunion / Autre
- [ ] Un seul déclencheur sélectionnable à la fois
- [ ] Le CTA "Continuer" n'est actif qu'après sélection

---

### US-021 · Saisie libre d'une situation
**Priorité : P0**

En tant que parent  
Je veux décrire la situation avec mes propres mots  
Afin que Lumi comprenne précisément ce qui se passe

Critères d'acceptation :
- [ ] Zone de texte libre avec placeholder adapté au déclencheur sélectionné
- [ ] Minimum 10 caractères pour envoyer
- [ ] Maximum 500 caractères
- [ ] Compteur de caractères visible
- [ ] CTA "Envoyer à Lumi" actif uniquement si minimum atteint
- [ ] Sauvegarde automatique de la saisie si le parent quitte l'écran (draft)

---

## BLOC 4 — Réponse Lumi

### US-030 · Réception de la réponse Lumi
**Priorité : P0**

En tant que parent  
Je veux recevoir une explication claire de la situation et une action concrète  
Afin de comprendre quoi faire à la maison sans jargon ni anxiété

Critères d'acceptation :
- [ ] La réponse s'affiche en moins de 10 secondes (dépend de l'API)
- [ ] La réponse contient une explication + 1 ou 2 actions
- [ ] Les actions sont affichées sous forme de cartes distinctes
- [ ] La réponse est sauvegardée automatiquement
- [ ] En cas d'erreur API, un message de fallback clair s'affiche

---

### US-031 · Marquage d'une action
**Priorité : P0**

En tant que parent  
Je veux marquer une action comme "faite" ou "à faire"  
Afin de suivre ce que j'ai déjà fait avec mon enfant

Critères d'acceptation :
- [ ] Chaque carte action a un bouton "Marquer comme fait"
- [ ] L'état de la carte change visuellement après marquage
- [ ] Le statut est persistant (survit à la fermeture de l'application)
- [ ] Possibilité de revenir en arrière (démarquer)

---

### US-032 · Question de suivi à Lumi
**Priorité : P1**

En tant que parent  
Je veux poser une question complémentaire à Lumi dans le contexte de la situation  
Afin d'approfondir un point sans ouvrir une nouvelle situation

Critères d'acceptation :
- [ ] Option "Poser une question à Lumi" visible après la réponse initiale
- [ ] La question est envoyée avec le contexte complet (profil enfant + situation + réponse initiale)
- [ ] 1 niveau de suivi en MVP (la question de suivi ne génère pas de nouvelle question de suivi)
- [ ] La réponse de suivi est sauvegardée avec la situation

---

## BLOC 5 — Historique

### US-040 · Accès à l'historique
**Priorité : P1**

En tant que parent  
Je veux accéder à la liste de mes situations passées  
Afin de retrouver une réponse de Lumi ou de voir l'évolution dans le temps

Critères d'acceptation :
- [ ] Liste chronologique inverse
- [ ] Chaque item affiche : date + type de déclencheur + résumé en 1 ligne
- [ ] Badge indiquant le statut des actions (toutes faites / en cours / aucune commencée)
- [ ] Tap sur un item → accès à la situation complète

---

### US-041 · Consultation d'une situation archivée
**Priorité : P1**

En tant que parent  
Je veux consulter une situation passée avec la réponse de Lumi  
Afin de me rappeler ce que Lumi avait conseillé

Critères d'acceptation :
- [ ] Situation saisie + réponse Lumi + actions disponibles
- [ ] Possibilité de modifier le statut des actions depuis cet écran

---

## BLOC 6 — Paramètres et conformité

### US-050 · Suppression du compte
**Priorité : P0** (obligation RGPD)

En tant que parent  
Je veux pouvoir supprimer mon compte et toutes mes données  
Afin d'exercer mon droit à l'effacement

Critères d'acceptation :
- [ ] Option accessible depuis les paramètres
- [ ] Confirmation en deux étapes (message d'avertissement + confirmation)
- [ ] Suppression complète de toutes les données (User, Child, situations, analyses, conversations)
- [ ] Confirmation par email après suppression
- [ ] Délai de suppression effective : immédiat en base, 30 jours en backup

---

### US-051 · Accès aux documents légaux
**Priorité : P0** (obligation légale)

En tant que parent  
Je veux accéder aux CGU et à la politique de confidentialité  
Afin de comprendre comment mes données sont utilisées

Critères d'acceptation :
- [ ] Liens accessibles depuis les paramètres ET depuis l'écran d'inscription
- [ ] Documents lisibles sur mobile (format web, pas PDF)

---

### US-052 · Modification des informations de compte
**Priorité : P1**

En tant que parent  
Je veux modifier mon adresse email ou mon mot de passe  
Afin de maintenir mon compte à jour

Critères d'acceptation :
- [ ] Modification d'email avec confirmation par email
- [ ] Modification de mot de passe avec saisie de l'ancien mot de passe

---

## BLOC 7 — Stories V1 (reportées)

### US-060 · Notifications push (V1)
En tant que parent / Je veux recevoir un rappel hebdomadaire / Afin de ne pas oublier de revenir sur l'application

### US-061 · Import de document (V1)
En tant que parent / Je veux photographier le bulletin de mon enfant / Afin que Lumi l'analyse sans que j'aie à tout retaper

### US-062 · Multi-enfants (V1)
En tant que parent de plusieurs enfants du primaire / Je veux créer plusieurs profils / Afin de suivre chaque enfant séparément

### US-063 · WhatsApp opt-in (V1)
En tant que parent / Je veux recevoir des résumés et rappels sur WhatsApp / Afin de rester informé sans ouvrir l'application

### US-064 · Abonnement premium (V1)
En tant que parent utilisateur régulier / Je veux accéder à plus de fonctionnalités via un abonnement / Afin d'aller plus loin dans le suivi
