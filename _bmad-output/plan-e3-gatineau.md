---
title: 'E3 · Localisation : Gatineau, Région de la capitale nationale'
type: fix
ticket: ''
created: '2026-12-21'
status: built
baseline_revision: 'fcdbfff'
route: oneshot
route_source: pinned
risk: low
review: quick
review_source: pinned
lenses_ran: [quick]
review_loop_iteration: 0
context: ['plan-e2-marque.md', 'demande du propriétaire du 2026-12-21']
---

<frozen-after-approval reason="human-owned intent">

## Intent

Cana Impex Group inc. n’est pas à Montréal : l’entreprise est à Gatineau. Le site doit dire « Région de la capitale nationale » et ne plus montrer Montréal, ni dans les textes ni sur la photo d’accueil.

</frozen-after-approval>

## Acceptance Criteria

- Le lieu affiché est « Gatineau · Région de la capitale nationale » en français et « Gatineau · National Capital Region » en anglais : accueil (sous les boutons), À propos, Nous joindre, pied de page, métadonnées et Open Graph.
- JSON-LD : `addressLocality` Gatineau, `addressRegion` QC, `addressCountry` CA ; `areaServed` Région de la capitale nationale (Gatineau-Ottawa) et Québec.
- La photo d’accueil montre la région Gatineau-Ottawa, sous une licence libre notée dans le dépôt (README, `docs/ASSETS.md`, `docs/licenses`). Lighthouse reste à 95 ou plus et le CLS à 0.
- Aucune occurrence de « Montréal » ni de « Montreal » dans le dépôt, textes juridiques compris.
- Un test de bout en bout vérifie qu’aucune page n’affiche Montréal (texte, titres, balises meta et JSON-LD). Captures Playwright FR, EN et mobile de l’aperçu Vercel jointes à la PR.
- Rien d’autre ne change : ni les forfaits, ni leurs prix.

## Code Map

- `lib/content.ts` : lieu (`location`) et présentation d’À propos (`aboutLead`, aussi description meta et Open Graph de la page).
- `lib/legal.ts` : adresse postale du responsable de la protection des renseignements personnels.
- `lib/structured-data.ts` : adresse et zone desservie du JSON-LD.
- `components/Pages.tsx`, `public/images/gatineau-ottawa.webp` : photo d’accueil.
- `tests/e2e/website.spec.ts` : vérification du lieu sur les 12 pages.

## Stories

### E3.1 · Gatineau, Région de la capitale nationale

Remplacer Montréal par Gatineau dans les textes, l’adresse postale des pages juridiques et le JSON-LD ; remplacer la photo d’accueil par la colline du Parlement vue du Musée canadien de l’histoire, à Gatineau (Dennis G. Jarvis, CC BY-SA 2.0) ; noter la licence ; ajouter le test de bout en bout.

## Plan Change Log

- 2026-12-21 · Photo de Wikimedia Commons sous CC BY-SA 2.0 : crédit obligatoire, fait dans le README et `docs/ASSETS.md`.

## Review Triage Log
