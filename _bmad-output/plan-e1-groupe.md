---
title: 'E1 · Le site bilingue de Cana Impex Group inc.'
type: feature
ticket: ''
created: '2026-12-12'
status: in-progress
baseline_revision: 'f612372abe3be29d1722c5f59f1db317111b97b1'
route: oneshot
route_source: pinned
risk: medium
review: quick
review_source: pinned
lenses_ran: []
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent">

## Intent

Reconstruire le site du groupe autour de deux activités. Un acheteur doit pouvoir décrire son projet de véhicule. Une entreprise doit pouvoir demander une automatisation, un tableau de bord ou une formation. Chaque visiteur choisit son parcours dans sa langue, puis prépare un courriel adapté. Un seul dépôt CANAIMPEX et un seul projet Vercel.

</frozen-after-approval>

## Code Map

- `app/[locale]`, `proxy.ts`, `lib/content.ts` portent les routes anglaises et françaises.
- La configuration actuelle de Vercel utilise Next.js et la préparation de courriels. Garder le destinataire configurable et une solution de copie manuelle.
- Les anciens liens vers les catégories de véhicules, guides et devis doivent conserver une destination pertinente.

## Implementation Notes

Une livraison cohérente, avec deux stories indépendantes dans Orca puis une intégration commune. Les nouvelles pages repartent d’une feuille blanche. Les exemples publics se limitent aux services et ne contiennent ni référence client, ni prix, ni promesse de financement.

### E1.1 · Explorer les deux activités

Créer `lib/divisions.ts` pour les contenus FR et EN, puis les afficher sur les pages automobile et numérique. Lorsqu’une personne choisit une activité, elle voit des prestations concrètes et peut lancer une demande ciblée.

### E1.2 · Préparer une demande

Créer `components/ProjectForm.tsx` et ses styles. Lorsque la personne change de sujet, les données demandées correspondent au projet. Lorsque la demande est complète, le visiteur peut relire, copier et ouvrir le courriel. Le site indique que l’envoi se fait dans la messagerie du visiteur.

### E1.3 · Accueil, navigation et intégration

Reconstruire l’interface dans `app/[locale]`, `components` et `styles`. Lorsque la personne change de langue, le parcours est conservé. Sur mobile, les deux activités restent accessibles au clavier et au toucher. Réunir les branches dans l’épopée et préparer la PR vers develop.

## Plan Change Log

## Review Triage Log

## Verification

- `npm run lint`, `npm run typecheck`, `npm test` et `npm run build` doivent réussir.
- Vérifier au navigateur les deux langues, la navigation mobile, les demandes et les anciennes URL.
- Vérifier l’aperçu Vercel et les contrôles de la PR.
