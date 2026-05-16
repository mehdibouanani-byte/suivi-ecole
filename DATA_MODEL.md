# DATA_MODEL.md — SUIVI ÉCOLE
> Architecture data · Entités · Relations · Schéma SQL · Version 1.0

---

## Principes de l'architecture data

1. **Données minimales** — ne collecter que ce qui est strictement nécessaire au fonctionnement
2. **Isolation des données enfant** — les données de l'enfant ne sont jamais exposées hors du contexte parental
3. **Séparation compte / profil** — un compte parent peut avoir plusieurs profils enfants (V1)
4. **Auditabilité** — chaque entité a `created_at`, les entités modifiables ont `updated_at`
5. **Suppression en cascade** — la suppression d'un compte entraîne la suppression de toutes les données associées
6. **UUID partout** — pas d'identifiants séquentiels exposés

---

## Schéma des entités

```
users
  └── children (1:N en V1, 1:1 en MVP)
        └── school_situations (1:N)
              └── analyses (1:1)
              │     └── recommendations (1:N)
              │           └── action_plans (1:1)
              └── lumi_conversations (1:1)

progress_events (V1)
  └── children (N:1)
```

---

## Entités MVP

### Table : `users`

Le compte parent. Contient uniquement ce qui est nécessaire à l'authentification et à la conformité RGPD.

| Colonne | Type | Contraintes | Description |
|---|---|---|---|
| `id` | UUID | PK, NOT NULL, DEFAULT gen_random_uuid() | Identifiant unique |
| `email` | VARCHAR(255) | UNIQUE, NOT NULL | Email de connexion |
| `created_at` | TIMESTAMPTZ | NOT NULL, DEFAULT now() | Date de création |
| `updated_at` | TIMESTAMPTZ | NOT NULL, DEFAULT now() | Dernière modification |
| `rgpd_consent` | BOOLEAN | NOT NULL, DEFAULT false | Consentement RGPD |
| `rgpd_consent_at` | TIMESTAMPTZ | NULL | Date du consentement RGPD |
| `deleted_at` | TIMESTAMPTZ | NULL | Soft delete (RGPD) |

> **Note** : Le mot de passe haché est géré par Supabase Auth — il n'apparaît pas dans ce schéma. Les champs WhatsApp sont préparés dans la table `user_preferences` (voir section V1).

**Index** : `email` (UNIQUE)

**Politique de suppression** : `deleted_at` non null → soft delete. Purge physique après 30 jours par job CRON.

---

### Table : `children`

Le profil enfant. Données minimales nécessaires à la personnalisation de Lumi.

| Colonne | Type | Contraintes | Description |
|---|---|---|---|
| `id` | UUID | PK, NOT NULL, DEFAULT gen_random_uuid() | Identifiant unique |
| `user_id` | UUID | FK → users.id, NOT NULL, ON DELETE CASCADE | Parent associé |
| `first_name` | VARCHAR(50) | NOT NULL | Prénom de l'enfant |
| `school_grade` | school_grade_enum | NOT NULL | Classe |
| `context_notes` | TEXT | NULL | Notes contextuelles optionnelles (max 500 chars côté app) |
| `created_at` | TIMESTAMPTZ | NOT NULL, DEFAULT now() | Date de création |
| `updated_at` | TIMESTAMPTZ | NOT NULL, DEFAULT now() | Dernière modification |

**Enum `school_grade_enum`** : `'CP'`, `'CE1'`, `'CE2'`, `'CM1'`, `'CM2'`

**Index** : `user_id`

**Contrainte MVP** : Un seul enfant actif par user en MVP (contrainte applicative, pas en base — pour simplifier la migration vers le multi-enfants en V1).

---

### Table : `school_situations`

La situation scolaire saisie par le parent. Point d'entrée central du flux.

| Colonne | Type | Contraintes | Description |
|---|---|---|---|
| `id` | UUID | PK, NOT NULL, DEFAULT gen_random_uuid() | Identifiant unique |
| `child_id` | UUID | FK → children.id, NOT NULL, ON DELETE CASCADE | Enfant associé |
| `trigger_type` | trigger_type_enum | NOT NULL | Type de déclencheur |
| `description` | TEXT | NOT NULL | Description libre saisie par le parent |
| `status` | situation_status_enum | NOT NULL, DEFAULT 'open' | Statut de la situation |
| `created_at` | TIMESTAMPTZ | NOT NULL, DEFAULT now() | Date de saisie |
| `updated_at` | TIMESTAMPTZ | NOT NULL, DEFAULT now() | Dernière modification |

**Enum `trigger_type_enum`** : `'bulletin'`, `'teacher_remark'`, `'observed_difficulty'`, `'meeting_prep'`, `'other'`

**Enum `situation_status_enum`** : `'open'`, `'processed'`, `'archived'`

**Index** : `child_id`, `created_at DESC`

---

### Table : `analyses`

La réponse générée par Lumi pour une situation donnée.

| Colonne | Type | Contraintes | Description |
|---|---|---|---|
| `id` | UUID | PK, NOT NULL, DEFAULT gen_random_uuid() | Identifiant unique |
| `situation_id` | UUID | FK → school_situations.id, UNIQUE, NOT NULL, ON DELETE CASCADE | Situation associée (1:1) |
| `lumi_response` | TEXT | NOT NULL | Réponse complète de Lumi |
| `model_version` | VARCHAR(50) | NOT NULL | Version du modèle Anthropic utilisé |
| `token_count` | INTEGER | NULL | Nombre de tokens consommés (monitoring) |
| `generated_at` | TIMESTAMPTZ | NOT NULL, DEFAULT now() | Timestamp de génération |
| `flagged` | BOOLEAN | NOT NULL, DEFAULT false | Réponse signalée par l'utilisateur |

**Index** : `situation_id`

---

### Table : `recommendations`

Les actions concrètes proposées par Lumi, extraites de l'analyse.

| Colonne | Type | Contraintes | Description |
|---|---|---|---|
| `id` | UUID | PK, NOT NULL, DEFAULT gen_random_uuid() | Identifiant unique |
| `analysis_id` | UUID | FK → analyses.id, NOT NULL, ON DELETE CASCADE | Analyse associée |
| `title` | VARCHAR(100) | NOT NULL | Titre court de l'action |
| `description` | TEXT | NOT NULL | Description complète de l'action |
| `estimated_duration` | VARCHAR(30) | NULL | Ex : "5 à 10 minutes" |
| `display_order` | SMALLINT | NOT NULL, DEFAULT 0 | Ordre d'affichage |
| `created_at` | TIMESTAMPTZ | NOT NULL, DEFAULT now() | Date de création |

**Contrainte** : Maximum 2 recommandations par analyse (contrainte applicative).

**Index** : `analysis_id`

---

### Table : `action_plans`

Le suivi de chaque action recommandée par le parent.

| Colonne | Type | Contraintes | Description |
|---|---|---|---|
| `id` | UUID | PK, NOT NULL, DEFAULT gen_random_uuid() | Identifiant unique |
| `recommendation_id` | UUID | FK → recommendations.id, UNIQUE, NOT NULL, ON DELETE CASCADE | Recommandation associée (1:1) |
| `situation_id` | UUID | FK → school_situations.id, NOT NULL, ON DELETE CASCADE | Situation associée (dénormalisation pour requêtes) |
| `status` | action_status_enum | NOT NULL, DEFAULT 'todo' | Statut de l'action |
| `updated_at` | TIMESTAMPTZ | NOT NULL, DEFAULT now() | Dernière modification du statut |

**Enum `action_status_enum`** : `'todo'`, `'in_progress'`, `'done'`, `'skipped'`

**Index** : `situation_id`, `recommendation_id`

---

### Table : `lumi_conversations`

L'historique de la conversation de suivi entre le parent et Lumi pour une situation donnée.

| Colonne | Type | Contraintes | Description |
|---|---|---|---|
| `id` | UUID | PK, NOT NULL, DEFAULT gen_random_uuid() | Identifiant unique |
| `situation_id` | UUID | FK → school_situations.id, UNIQUE, NOT NULL, ON DELETE CASCADE | Situation associée (1:1) |
| `messages` | JSONB | NOT NULL, DEFAULT '[]' | Historique complet des messages |
| `created_at` | TIMESTAMPTZ | NOT NULL, DEFAULT now() | Date de création |
| `updated_at` | TIMESTAMPTZ | NOT NULL, DEFAULT now() | Dernière modification |

**Structure JSON `messages`** :
```json
[
  {
    "role": "user",
    "content": "Message du parent",
    "timestamp": "2024-09-15T18:30:00Z"
  },
  {
    "role": "assistant",
    "content": "Réponse de Lumi",
    "timestamp": "2024-09-15T18:30:05Z"
  }
]
```

**Note** : Le premier message de Lumi (l'analyse initiale) est stocké dans `analyses.lumi_response`. La `lumi_conversations` ne contient que les échanges de suivi.

**Index** : `situation_id`

---

## Entités V1 (préparées, non implémentées en MVP)

### Table : `user_preferences` (V1)

Préférences utilisateur incluant l'opt-in WhatsApp.

| Colonne | Type | Description |
|---|---|---|
| `id` | UUID | PK |
| `user_id` | UUID | FK → users.id |
| `whatsapp_opt_in` | BOOLEAN | Consentement WhatsApp |
| `whatsapp_phone` | VARCHAR(20) | Numéro E.164 (ex : +33612345678) |
| `whatsapp_opt_in_at` | TIMESTAMPTZ | Date du consentement |
| `notification_frequency` | frequency_enum | 'weekly' / 'biweekly' / 'off' |
| `created_at` | TIMESTAMPTZ | — |
| `updated_at` | TIMESTAMPTZ | — |

---

### Table : `progress_events` (V1)

Événements de progression de l'enfant pour le suivi longitudinal.

| Colonne | Type | Description |
|---|---|---|
| `id` | UUID | PK |
| `child_id` | UUID | FK → children.id |
| `event_type` | event_type_enum | 'action_done' / 'situation_resolved' / 'new_topic' |
| `description` | TEXT | Description de l'événement |
| `created_at` | TIMESTAMPTZ | — |

---

## Schéma SQL complet (MVP)

```sql
-- Extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Enums
CREATE TYPE school_grade_enum AS ENUM ('CP', 'CE1', 'CE2', 'CM1', 'CM2');
CREATE TYPE trigger_type_enum AS ENUM ('bulletin', 'teacher_remark', 'observed_difficulty', 'meeting_prep', 'other');
CREATE TYPE situation_status_enum AS ENUM ('open', 'processed', 'archived');
CREATE TYPE action_status_enum AS ENUM ('todo', 'in_progress', 'done', 'skipped');

-- Table users
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  rgpd_consent BOOLEAN NOT NULL DEFAULT false,
  rgpd_consent_at TIMESTAMPTZ,
  deleted_at TIMESTAMPTZ
);

-- Table children
CREATE TABLE children (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  first_name VARCHAR(50) NOT NULL,
  school_grade school_grade_enum NOT NULL,
  context_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_children_user_id ON children(user_id);

-- Table school_situations
CREATE TABLE school_situations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  child_id UUID NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  trigger_type trigger_type_enum NOT NULL,
  description TEXT NOT NULL,
  status situation_status_enum NOT NULL DEFAULT 'open',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_situations_child_id ON school_situations(child_id);
CREATE INDEX idx_situations_created_at ON school_situations(created_at DESC);

-- Table analyses
CREATE TABLE analyses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  situation_id UUID UNIQUE NOT NULL REFERENCES school_situations(id) ON DELETE CASCADE,
  lumi_response TEXT NOT NULL,
  model_version VARCHAR(50) NOT NULL,
  token_count INTEGER,
  generated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  flagged BOOLEAN NOT NULL DEFAULT false
);

-- Table recommendations
CREATE TABLE recommendations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  analysis_id UUID NOT NULL REFERENCES analyses(id) ON DELETE CASCADE,
  title VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  estimated_duration VARCHAR(30),
  display_order SMALLINT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_recommendations_analysis_id ON recommendations(analysis_id);

-- Table action_plans
CREATE TABLE action_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recommendation_id UUID UNIQUE NOT NULL REFERENCES recommendations(id) ON DELETE CASCADE,
  situation_id UUID NOT NULL REFERENCES school_situations(id) ON DELETE CASCADE,
  status action_status_enum NOT NULL DEFAULT 'todo',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_action_plans_situation_id ON action_plans(situation_id);

-- Table lumi_conversations
CREATE TABLE lumi_conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  situation_id UUID UNIQUE NOT NULL REFERENCES school_situations(id) ON DELETE CASCADE,
  messages JSONB NOT NULL DEFAULT '[]',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Trigger : updated_at automatique
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_children_updated_at BEFORE UPDATE ON children FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_situations_updated_at BEFORE UPDATE ON school_situations FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_conversations_updated_at BEFORE UPDATE ON lumi_conversations FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trg_action_plans_updated_at BEFORE UPDATE ON action_plans FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

---

## Row Level Security (Supabase)

Chaque table doit avoir une politique RLS qui garantit qu'un utilisateur ne peut accéder qu'à ses propres données.

```sql
-- Activer RLS sur toutes les tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE children ENABLE ROW LEVEL SECURITY;
ALTER TABLE school_situations ENABLE ROW LEVEL SECURITY;
ALTER TABLE analyses ENABLE ROW LEVEL SECURITY;
ALTER TABLE recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE action_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE lumi_conversations ENABLE ROW LEVEL SECURITY;

-- Politique users : un user ne voit que son propre enregistrement
CREATE POLICY "users_own_data" ON users
  FOR ALL USING (auth.uid() = id);

-- Politique children : via user_id
CREATE POLICY "children_own_data" ON children
  FOR ALL USING (user_id = auth.uid());

-- Politique situations : via children
CREATE POLICY "situations_own_data" ON school_situations
  FOR ALL USING (
    child_id IN (SELECT id FROM children WHERE user_id = auth.uid())
  );

-- Politique analyses : via situations
CREATE POLICY "analyses_own_data" ON analyses
  FOR ALL USING (
    situation_id IN (
      SELECT ss.id FROM school_situations ss
      JOIN children c ON ss.child_id = c.id
      WHERE c.user_id = auth.uid()
    )
  );

-- Politique recommendations : via analyses
CREATE POLICY "recommendations_own_data" ON recommendations
  FOR ALL USING (
    analysis_id IN (
      SELECT a.id FROM analyses a
      JOIN school_situations ss ON a.situation_id = ss.id
      JOIN children c ON ss.child_id = c.id
      WHERE c.user_id = auth.uid()
    )
  );

-- Politique action_plans : via situations
CREATE POLICY "action_plans_own_data" ON action_plans
  FOR ALL USING (
    situation_id IN (
      SELECT ss.id FROM school_situations ss
      JOIN children c ON ss.child_id = c.id
      WHERE c.user_id = auth.uid()
    )
  );

-- Politique lumi_conversations : via situations
CREATE POLICY "conversations_own_data" ON lumi_conversations
  FOR ALL USING (
    situation_id IN (
      SELECT ss.id FROM school_situations ss
      JOIN children c ON ss.child_id = c.id
      WHERE c.user_id = auth.uid()
    )
  );
```

---

## Notes importantes

- **Appels Lumi** : les appels à l'API Anthropic se font côté serveur (Next.js API Routes) — jamais côté client. La clé API n'est jamais exposée.
- **Données personnelles enfant** : le prénom de l'enfant est envoyé à l'API Anthropic dans le prompt. Ce point doit être mentionné dans la politique de confidentialité.
- **Rétention des données** : à définir dans `SECURITY_PRIVACY.md`. Hypothèse : 3 ans après la dernière connexion, avec rappel par email.
- **Backup** : Supabase gère les backups automatiques — vérifier la politique selon le plan souscrit.
