---
title: 'E2 · Refonte de marque de Cana Impex Group inc.'
type: feature
ticket: ''
created: '2026-12-21'
status: built
baseline_revision: '5729147'
route: oneshot
route_source: pinned
risk: medium
review: quick
review_source: pinned
lenses_ran: [quick]
review_loop_iteration: 0
context: ['identite-marque.md v1 du 2026-12-21']
---

<frozen-after-approval reason="human-owned intent">

## Intent

Refaire le site avec l’identité de marque v1 : « La techno des grands, à la taille des PME. » Le site présente seulement les services numériques de Cana Impex Group inc. ; l’exportation de véhicules est retirée. Le français devient la langue par défaut à la racine, l’anglais complet passe sous `/en`.

</frozen-after-approval>

## Acceptance Criteria

- Aucun texte, image, page, menu, métadonnée ni entrée du plan du site ne parle d’automobile. Les anciennes adresses automobiles redirigent (308) vers l’accueil de leur langue.
- Logo piste C en SVG dans l’en-tête et le pied de page, favicon et icônes d’application ; Manrope et Instrument Serif ; palette, boutons pilule ↗, cartes à 16 px, grille de 8 px, contenu de 1160 px au plus ; mode sombre ; contrastes WCAG AA (axe sans violation sérieuse en clair et en sombre).
- Accueil conforme à la maquette : hero et slogan, 6 services, méthode en 3 étapes, bloc « Prix clair », appel à l’action. Aucun témoignage inventé : l’emplacement reste vide.
- Pages Services (un bloc par service), À propos, Nous joindre (canaimpexgroup@gmail.com, Gatineau · Région de la capitale nationale, aucun numéro), Conditions et Confidentialité (Loi 25), marquées comme modèles à faire valider, sans aucun prix.
- Français à `/`, anglais à `/en` ; anciennes adresses anglaises vers `/en/...`, `/fr/...` vers `/...` (308) ; `hreflang` fr-CA, en-CA et x-default (français).
- Titres, descriptions, Open Graph avec le slogan, sitemap, robots et manifeste à jour.
- Aucune mention de client, de tiers exclus ni de prix de forfait.

## Code Map

- `lib/content.ts` : adresses des pages par langue, textes, six services. `lib/legal.ts` : conditions et confidentialité.
- `components/` : en-tête, pages, formulaire. `styles/global.css` : variables `--cig-*` et thèmes.
- `proxy.ts` et `next.config.ts` : langue par défaut et redirections. `scripts/export-brand.mjs` : fichiers de marque.

## Stories

### E2.1 · Marque et composants

Générer le logo piste C, le mark, les favicons, les icônes d’application et les images Open Graph. Poser les variables de marque, les polices, les pilules, les cartes et le mode sombre ; en-tête et pied de page avec le logo SVG.

### E2.2 · Accueil

Contenu bilingue et page d’accueil : hero sur la colline du Parlement vue de Gatineau sous voile marine, slogan, six services, méthode, prix clair, appel à l’action, emplacement de témoignage non affiché.

### E2.3 · Services et À propos

Un bloc par service (ce qui est compris, bénéfice, lien vers une demande ciblée) ; mission, promesse, clientèle et valeurs.

### E2.4 · Contact et pages légales

Formulaire de demande par courriel avec les six services ; coordonnées sans numéro ; conditions (Stripe, débit préautorisé ou carte, 12 mois, préavis de 30 jours, TPS et TVQ en sus) et confidentialité (Loi 25), marquées comme modèles. API de contact sans devis automobile.

### E2.5 · Bilingue et redirections

Français à la racine, anglais sous `/en`, adresses traduites, redirections 308, `hreflang`, métadonnées, sitemap, robots ; tests de bout en bout.

### E2.6 · Retrait de l’automobile

Supprimer pages, données, images, studio Sanity, API de devis, scène 3D et dépendances devenues inutiles.

## Plan Change Log

- 2026-12-21 · Langue par défaut : le français à `/` et l’anglais à `/en`, choisi par le propriétaire.
- 2026-12-21 · Localisation corrigée par le propriétaire : Gatineau, Région de la capitale nationale (voir `plan-e3-gatineau.md`).

## Review Triage Log
