---
title: 'E5 · Photos : région de la capitale nationale et technologie'
type: feature
ticket: ''
created: '2026-12-21'
status: built
baseline_revision: 'a71d5c2'
route: oneshot
route_source: pinned
risk: low
review: quick
review_source: pinned
lenses_ran: [quick]
review_loop_iteration: 0
context: ['plan-e3-gatineau.md', 'demande du propriétaire du 2026-12-21']
---

<frozen-after-approval reason="human-owned intent">

## Intent

Le propriétaire veut plus de belles photos sur le site, dans le style de l’ancienne photo d’accueil (la grande roue au crépuscule, retirée en E3 : photo réelle, lumineuse, plein cadre). Thèmes : Gatineau, Ottawa et la région de la capitale nationale, puis la technologie et le travail. Aucune photo d’une autre ville présentée comme la région, aucun véhicule. Seulement des images libres d’usage commercial sans attribution obligatoire.

</frozen-after-approval>

## Acceptance Criteria

- Accueil, services, À propos et Nous joindre, en français et en anglais : bandeaux photo et images de section. Région : colline du Parlement vue de Gatineau, rivière des Outaouais, parc de la Gatineau, Musée canadien de l’histoire. Technologie : bureau, code, serveurs, cybersécurité, IA.
- Licences : Unsplash, Pexels, CC0 ou domaine public seulement. Aucun CC BY ni CC BY-SA, aucune photo Unsplash+, aucune image générée imitant une marque, aucun logo ni visage reconnaissable mis en avant, aucun véhicule.
- Fichiers dans `public/images`, 1920 px de large au plus, servis en AVIF ou WebP par next/image, avec un texte alternatif français et anglais.
- `docs/credits-images.md` liste chaque image (fichier, URL source, auteur, licence). Un test échoue si une image de `public/images` n’y figure pas.
- Seul le bandeau principal de chaque page est préchargé ; les autres photos sont en chargement différé. Le LCP ne se dégrade pas sensiblement (Lighthouse avant et après).
- Tests de bout en bout : chaque image se charge sur ces 8 pages, au bureau et sur mobile, sans erreur JavaScript. Passage Playwright sur l’aperçu Vercel de la PR, captures jointes.
- Rien d’autre ne change : ni les textes, ni les forfaits, ni les prix ; aucun témoignage.

## Code Map

- `lib/images.ts` : catalogue des photos (fichier, dimensions, textes alternatifs, légendes).
- `components/Pages.tsx` : `BannerPhoto` (bandeau préchargé), `SectionPhoto` (différée), rangée de photos et bande du parc de la Gatineau à l’accueil, photo de chaque service, photo d’À propos, bandeaux des services, d’À propos et de Nous joindre.
- `styles/global.css` : voile marine uni des bandeaux, photos de section.
- `next.config.ts` : formats AVIF et WebP, largeurs servies.
- `public/images/region`, `public/images/tech` : 15 photos Unsplash.
- `docs/credits-images.md`, `tests/credits-images.test.ts`, `tests/e2e/website.spec.ts`.

## Stories

### E5.1 · Photos de la région et de la technologie

Choisir 15 photos Unsplash (licence vérifiée sur chaque page : « Free to use under the Unsplash License »), les redimensionner et les compresser ; les placer dans les pages ; créditer chaque image ; ajouter les tests unitaires et de bout en bout ; mesurer Lighthouse avant et après.

## Plan Change Log

- 2026-12-21 · La photo d’accueil d’E3 (« Ottawa skyline 2018 », Dennis G. Jarvis, CC BY-SA 2.0) est remplacée par une photo sous licence Unsplash du même point de vue (colline du Parlement vue du Musée canadien de l’histoire, à Gatineau) : la règle de cette story exclut le CC BY-SA. `docs/licenses/Photo-Gatineau-Ottawa-CC-BY-SA-2.0.txt` est retiré.
- 2026-12-21 · Voile des bandeaux abaissé de 80 % à 62 % pour que les photos restent lumineuses ; le texte blanc reste lisible.
- 2026-12-21 · Demande du propriétaire sur la même PR : la carte « IA branchée sur Odoo » de la page Services (FR et EN) devient moins technique. Titre court conservé (aussi sur l’accueil, dans le formulaire et le JSON-LD) et nouveau sous-titre : « Des indicateurs pertinents et précis pour le contexte de votre propre IA (systèmes RAG et MCP) » / « Relevant and precise metrics for your own AI context (RAG and MCP systems) ». Paragraphe avec deux exemples de questions, puis RAG et MCP en mots simples ; nouvelle phrase en gras et nouvelle liste « Ce qui est inclus ». « Sans exportation » devient « aucun fichier à exporter » : le test e2e interdit le mot « exportation » (ancien contenu d’export de véhicules). Test e2e ajouté pour cette carte.

## Review Triage Log
