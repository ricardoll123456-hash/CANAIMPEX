# Provenance des fichiers

| Fichier | Origine | Droits |
| --- | --- | --- |
| `public/brand/*`, `public/favicon.ico` | Générés par `scripts/export-brand.mjs` (géométrie des barres et lettrage vectorisé) | Identité créée pour Cana Impex Group inc. ; aucune vérification de marque de commerce |
| `public/images/region/*`, `public/images/tech/*` | Photos de la région de Gatineau-Ottawa et de technologie, téléchargées d’Unsplash, redimensionnées et compressées en WebP | [Licence Unsplash](https://unsplash.com/license) : usage commercial permis, attribution non obligatoire. Liste complète (source, auteur, licence) dans [docs/credits-images.md](credits-images.md) |
| Polices Manrope et Instrument Serif | Fichiers woff2 latin et latin étendu de Fontsource, copiés dans `public/fonts` et préchargés | SIL Open Font License ; copies des licences dans `docs/licenses` |
| `public/visuals/*` (accueil, sous la scène des services) | Images 3D modelées et rendues en code par `scripts/render-row-visuals.mjs` ; données fictives | Créées pour Cana Impex Group inc. ; three.js sous licence MIT |
| Icônes | Lucide React | Licence ISC ; copie dans `docs/licenses` |
| Scène 3D des services (accueil) | Objets modelés en code dans `lib/services-objects.ts`, marque reprise de `public/brand/mark.svg` ; affichage par three.js | Objets créés pour Cana Impex Group inc. ; three.js sous licence MIT, copie dans `docs/licenses` |

Les trois photos de la rangée sous les services (bureau, écrans de code, lumières bleues, Unsplash) ont été retirées le 2026-12-23 : elles ne montraient pas le travail de l’entreprise. Trois visuels 3D les remplacent.

La première photo d’accueil (Unsplash) a été retirée le 2026-12-21 : elle ne montrait pas la région de l’entreprise. Sa remplaçante, « Ottawa skyline 2018 » de Dennis G. Jarvis (CC BY-SA 2.0), a été retirée le même jour : les photos du site doivent être libres d’usage sans attribution obligatoire.

Les anciennes images automobiles (VUS, silhouettes, affiches) et leurs sources ont été retirées le 2026-12-21, avec l’exportation de véhicules.
