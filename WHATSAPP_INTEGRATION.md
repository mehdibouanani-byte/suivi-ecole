# WHATSAPP_INTEGRATION.md — SUIVI ÉCOLE
> Canal WhatsApp · Architecture V1 · Reporté MVP · Version 1.0

---

## Statut

**WhatsApp est exclu du MVP.** Ce document prépare l'architecture V1 pour éviter de reconstruire à zéro lors de l'implémentation.

Aucun code WhatsApp ne doit être écrit en MVP. Les colonnes de données sont préparées dans `user_preferences` (voir `DATA_MODEL.md`).

---

## Rôle de WhatsApp dans SUIVI ÉCOLE

WhatsApp est un canal de maintien du lien, pas un canal principal. Il ne remplace pas l'application.

### Ce que WhatsApp fait (V1)

| Type de message | Déclencheur | Contenu |
|---|---|---|
| Résumé hebdomadaire | Chaque dimanche soir (configurable) | Résumé de la semaine : situations créées, actions faites, rappel des actions en cours |
| Rappel d'action | 3 jours après une action marquée "à faire" non faite | "Vous aviez prévu de [titre action] avec [prénom]. L'avez-vous fait ?" |
| Invitation de retour | 14 jours sans connexion | "Bonjour ! Avez-vous quelque chose à dire à Lumi sur la scolarité de [prénom] ?" |
| Réponse rapide | Réception d'un "Oui" ou "Non" en réponse à un rappel | Mise à jour du statut de l'action dans l'app |

### Ce que WhatsApp ne fait jamais

- Envoyer des données scolaires sensibles dans le message
- Contenir des réponses de Lumi complètes (lien vers l'app uniquement)
- Envoyer plus d'un message par jour
- Envoyer des messages sans opt-in explicite
- Contenir des données de tiers (enseignant, autre enfant)

---

## Règles officielles WhatsApp Business (sources Meta)

> Sources : WhatsApp Business Messaging Policy, Business Terms, Data Processing Terms — à vérifier mensuellement. URLs dans `SOURCES_OFFICIELLES.md`.

### Opt-in
- L'opt-in doit être **explicite, préalable et traçable** : l'utilisateur doit activement accepter de recevoir des messages WhatsApp
- L'opt-in est distinct du consentement RGPD principal — il doit être recueilli séparément
- La date et le canal d'opt-in doivent être journalisés (`whatsapp_opt_in_at` en base)
- L'utilisateur doit être informé clairement du type de messages qu'il recevra

### Opt-out
- L'opt-out doit être **immédiat** et accessible à tout moment
- Répondre "STOP" à n'importe quel message doit déclencher la désinscription dans les secondes suivantes
- L'opt-out doit aussi être disponible depuis les paramètres de l'application
- Après opt-out, aucun message commercial ou de rappel ne doit être envoyé

### Templates approuvés
- Tout message envoyé **en dehors de la fenêtre de service de 24 heures** doit utiliser un **template approuvé par Meta**
- Les templates doivent être soumis à Meta et approuvés avant tout envoi en production
- Les templates de SUIVI ÉCOLE sont de type **utility** (rappels, résumés liés à une action utilisateur) — jamais de type **marketing** sans opt-in spécifique supplémentaire
- Ne jamais initier une conversation hors fenêtre 24h avec un message non-template

### Fenêtre de service 24 heures
- Après le dernier message d'un utilisateur, une **fenêtre de service de 24 heures** s'ouvre
- Dans cette fenêtre : envoi de messages libres possible (réponses, confirmations)
- Hors fenêtre : templates approuvés obligatoires

### Catégories de messages
| Catégorie | Usage SUIVI ÉCOLE | Template requis hors fenêtre |
|---|---|---|
| Service | Réponse directe à un message utilisateur | Non |
| Utility | Rappels d'action, résumés hebdomadaires liés à l'usage | Oui |
| Marketing | Promotions, acquisition | Non utilisé en MVP/V1 |

### Minimisation des données dans WhatsApp
- Les messages ne doivent contenir **aucune donnée scolaire sensible**
- Le prénom de l'enfant peut apparaître dans les messages ("Bonjour, avez-vous pu travailler avec [prénom] ?")
- **Le nom de famille, la classe, les situations scolaires détaillées ou les réponses de Lumi ne transitent jamais par WhatsApp**
- Tout contenu complet est accessible uniquement via un lien sécurisé vers l'application
- Vérifier que le Data Processing Agreement (DPA) Meta est signé avant tout envoi de données personnelles

### Surveillance qualité
- Surveiller le **quality rating** du compte WhatsApp Business (impact sur les limites d'envoi)
- Surveiller le **messaging_limit_tier** (nombre maximum de conversations par jour)

---

## Fournisseur

### Options à comparer en V1

| Fournisseur | Avantages | Inconvénients |
|---|---|---|
| **Twilio** | Documentation excellente, API simple, sandbox gratuit | Coût plus élevé à l'usage |
| **WhatsApp Business Cloud API (Meta)** | Coût plus bas, direct Meta, pas d'intermédiaire | Configuration plus complexe, validation Meta requise |
| **360dialog** | Partenaire Meta officiel, bon rapport qualité/prix | Moins documenté que Twilio |

**Recommandation provisoire** : Twilio pour la V1 (rapidité de mise en place, sandbox disponible). Migration vers WhatsApp Business Cloud API possible en V2 si les volumes le justifient.

**Décision finale** : à prendre en début de V1, après avoir validé les volumes estimés.

---

## Architecture technique V1

### Flux d'envoi (Résumé hebdomadaire)

```
[CRON job Vercel — dim. 18h]
    ↓
Requête Supabase : users avec whatsapp_opt_in = true
    ↓
Pour chaque user : récupérer situations + actions de la semaine
    ↓
Générer le message résumé (template, pas IA)
    ↓
Appel Twilio API (ou WhatsApp Cloud API)
    ↓
Log de l'envoi dans whatsapp_message_logs
```

### Flux de réception (réponse rapide)

```
[Webhook Twilio → POST /api/whatsapp/webhook]
    ↓
Identifier le user via le numéro de téléphone
    ↓
Parser la réponse (Oui / Non / Stop)
    ↓
Si "Oui" ou "Non" → mettre à jour le statut de l'action concernée
Si "Stop" → désactiver whatsapp_opt_in pour ce user (immédiat)
    ↓
Confirmer la réception (message de retour simple)
```

---

## Tables de données V1 (à créer en V1, pas en MVP)

### `user_preferences` (extension de la table existante)

Voir `DATA_MODEL.md` — section entités V1.

### `whatsapp_message_logs`

| Colonne | Type | Description |
|---|---|---|
| `id` | UUID | PK |
| `user_id` | UUID | FK → users.id |
| `message_type` | VARCHAR(50) | 'weekly_summary' / 'action_reminder' / 'return_invite' |
| `sent_at` | TIMESTAMPTZ | Date d'envoi |
| `status` | VARCHAR(20) | 'sent' / 'delivered' / 'failed' |
| `twilio_sid` | VARCHAR(50) | ID de message Twilio |

---

## Consentement et conformité

### Opt-in

- L'opt-in WhatsApp est **séparé** du consentement RGPD principal
- L'activation se fait depuis les paramètres de l'application, jamais par défaut
- L'utilisateur saisit son numéro de téléphone et confirme son numéro via un code OTP envoyé sur WhatsApp
- Le consentement est tracé dans `user_preferences.whatsapp_opt_in_at`
- L'utilisateur choisit sa fréquence : hebdomadaire / bimensuel / uniquement rappels

### Opt-out

- Répondre "STOP" à n'importe quel message désactive immédiatement les envois
- L'opt-out est également disponible dans les paramètres de l'application
- L'opt-out est traité en temps réel (webhook)

### Ce qui est envoyé

Les messages WhatsApp ne doivent contenir aucune donnée scolaire sensible. Le modèle de message est :

```
Résumé semaine (template) :
"Bonjour ! Cette semaine avec [Prénom] : 1 situation traitée, 1 action en cours.
Ouvrez l'application pour voir les détails 👉 [lien]"

Rappel action (template) :
"Bonjour ! Vous aviez prévu : [titre action]. L'avez-vous fait ?
Répondez Oui ou Non, ou ouvrez l'application pour plus de détails."
```

Aucune réponse de Lumi ne transite par WhatsApp. Le lien renvoie vers l'app.

---

## Préparation architecture en MVP (sans code)

Les actions à anticiper dès le MVP pour faciliter l'intégration V1 :

1. ✅ Colonnes `whatsapp_opt_in` et `whatsapp_phone` préparées dans `user_preferences`
2. ✅ Variable d'environnement Twilio ajoutée dans `.env.example` (commentée)
3. ✅ Route `/api/whatsapp/webhook` créée comme stub (retourne 200, pas de logique)
4. ✅ Structure `whatsapp_message_logs` documentée (pas créée en MVP)
5. ✅ Section opt-in dans les paramètres prévue dans `UX_FLOW.md` (désactivée en MVP)
