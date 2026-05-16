# SOURCES_OFFICIELLES.md — SUIVI ÉCOLE
> Référentiel documentaire officiel · Consulté le 15 mai 2026 · Version 1.0

---

## Règles de gouvernance

**Hiérarchie des niveaux de référence**

| Niveau | Type | Exemples |
|---|---|---|
| 1 — Normatif | Textes opposables : programmes, décrets, arrêtés, policies, terms | Programmes BOENJS, RGPD, WhatsApp Business Policy |
| 2 — Officiel d'accompagnement | Guides, livrets, fiches Éduscol, ressources pédagogiques | Livrets d'accompagnement cycle 2/3 |
| 3 — Officiel annuel / évolutif | Évaluations nationales, pricing WhatsApp, changelog Meta | Page DEPP, tarifs WhatsApp Cloud API |
| 4 — Orientation non officielle | Articles, blogs, interprétations tierces | À ne jamais utiliser comme référence normative |

**Statuts des sources**

- `officiel_normatif` — texte de référence en vigueur
- `officiel_accompagnement` — guide ou ressource complémentaire
- `officiel_annuel` — mis à jour chaque année, à surveiller
- `externe_reference` — source externe de confiance, non figée
- `obsolete_a_verifier` — antérieur à un programme plus récent, à croiser

**Règle d'ancienneté** : tout document antérieur à un programme 2024 ou 2025 doit être marqué `obsolete_a_verifier` pour le français et les mathématiques du cycle 2 et du cycle 3.

---

## Sources Éducation nationale

### Hub général

| Document | URL | Statut | Date |
|---|---|---|---|
| Hub programmes scolaires | https://www.education.gouv.fr/programmes-scolaires-41483 | `officiel_normatif` | Page active 2026 |

### Socle commun

| Document | URL | Statut | Date |
|---|---|---|---|
| Page ministère socle commun | https://www.education.gouv.fr/le-socle-commun-de-connaissances-de-competences-et-de-culture-12512 | `officiel_normatif` | Mise à jour 19-02-2026 |
| Décret du 31-03-2015 | https://www.education.gouv.fr/bo/15/Hebdo17/MENE1506516D.htm | `officiel_normatif` | En vigueur depuis 2016 |

### Cycle 2 (CP, CE1, CE2)

| Document | URL | Statut | Date d'effet |
|---|---|---|---|
| Programme 2024 — français et mathématiques | https://www.education.gouv.fr/bo/2024/Hebdo41/MENE2415135A | `officiel_normatif` | Rentrée 2025-2026 |
| Programme 2020 — autres disciplines | https://www.education.gouv.fr/bo/20/Hebdo31/MENE2018714A.htm | `officiel_normatif` | En vigueur depuis 2020 |

### Cycle 3 (CM1, CM2, 6e)

| Document | URL | Statut | Date d'effet |
|---|---|---|---|
| Programme 2025 — français et mathématiques | https://www.education.gouv.fr/bo/2025/Hebdo16/MENE2504620A | `officiel_normatif` | CM1 et 6e : rentrée 2025-2026 · CM2 : rentrée 2026-2027 |
| Programme 2020 — autres disciplines | https://www.education.gouv.fr/bo/20/Hebdo31/MENE2018714A.htm | `officiel_normatif` | En vigueur depuis 2020 |

> ⚠️ **Point de vigilance CM2** : le programme 2025 cycle 3 (français/maths) ne s'applique au CM2 qu'à partir de la rentrée 2026-2027. Pour 2025-2026, le CM2 reste sous l'ancien cadre.

### Repères annuels et attendus de fin d'année

| Document | URL | Statut | Date | Note |
|---|---|---|---|---|
| Note de service 2019 + annexes | https://www.education.gouv.fr/bo/19/Hebdo22/MENE1913283N.htm | `obsolete_a_verifier` | 28-05-2019 | Utile mais à croiser avec programmes 2024/2025 pour français et maths |
| Repères cycle 2 — français | Annexe BOENJS 2019 | `obsolete_a_verifier` | 2019 | À vérifier contre programme cycle 2 2024 |
| Repères cycle 2 — mathématiques | Annexe BOENJS 2019 | `obsolete_a_verifier` | 2019 | À vérifier contre programme cycle 2 2024 |
| Repères cycle 3 — français | Annexe BOENJS 2019 | `obsolete_a_verifier` | 2019 | À vérifier contre programme cycle 3 2025 |
| Repères cycle 3 — mathématiques | Annexe BOENJS 2019 | `obsolete_a_verifier` | 2019 | À vérifier contre programme cycle 3 2025 |

### Évaluations nationales

| Document | URL | Statut | Note |
|---|---|---|---|
| Page DEPP évaluations nationales exhaustives | https://www.education.gouv.fr/depp/les-evaluations-nationales-exhaustives-451788 | `officiel_annuel` | Mis à jour chaque année — ne pas figer |
| Fiches descriptives des exercices Repères | Page officielle DEPP | `officiel_accompagnement` | Utile pour comprendre ce que mesurent les évaluations |

---

## Sources WhatsApp / Meta

| Document | URL | Statut | Note |
|---|---|---|---|
| WhatsApp Business Messaging Policy | https://www.whatsapp.com/legal/business-policy/ | `externe_reference` | Évolue régulièrement — à vérifier mensuellement |
| WhatsApp Business Terms | https://www.whatsapp.com/legal/business-terms | `externe_reference` | À vérifier à chaque modification |
| WhatsApp Data Processing Terms | https://www.whatsapp.com/legal/business-data-processing-terms | `externe_reference` | Obligatoire avant implémentation V1 |
| Meta Business Messaging — Hub développeur | https://developers.facebook.com/docs/whatsapp | `externe_reference` | Référence technique API |
| WhatsApp Business pricing | https://business.whatsapp.com/products/platform-pricing | `officiel_annuel` | Évolue — ne pas figer, référencer uniquement |

---

## Sources CNIL / RGPD

| Document | URL | Statut |
|---|---|---|
| RGPD — texte officiel EUR-Lex | https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679 | `officiel_normatif` |
| CNIL — Grands principes du RGPD | https://www.cnil.fr/fr/rgpd-de-quoi-parle-t-on | `externe_reference` |
| CNIL — Droits numériques des mineurs | https://www.cnil.fr/fr/mineurs | `externe_reference` |

---

## Calendrier de veille documentaire

| Source | Fréquence de vérification |
|---|---|
| Nouveaux BOENJS (cycles 2 et 3) | Mensuel |
| Livrets d'accompagnement Éduscol | Mensuel |
| Évaluations nationales DEPP | Annuel (rentrée) |
| WhatsApp Business Messaging Policy | Mensuel |
| Pricing WhatsApp | Mensuel |
| Changelog Meta Business Messaging | Mensuel |
| CNIL — évolutions mineurs | Trimestriel |
