# Crédits des images

Chaque fichier de `public/images` figure ci-dessous avec sa source, son auteur et sa licence. Le test `tests/credits-images.test.ts` échoue si une image du dossier manque à ce tableau, si une ligne pointe vers un fichier absent ou si une licence n’est pas permise.

## Règles

- Licences permises : [licence Unsplash](https://unsplash.com/license), [licence Pexels](https://www.pexels.com/license/), CC0 ou domaine public (Wikimedia Commons seulement sous CC0 ou dans le domaine public). Toutes permettent l’usage commercial sans attribution obligatoire ; le crédit est donné ici par courtoisie.
- Interdits : CC BY, CC BY-SA, photos Unsplash+ (licence payante), images générées qui imitent une marque, logos ou visages reconnaissables mis en avant, véhicules.
- La licence Unsplash interdit de revendre une photo telle quelle ou de constituer une banque d’images concurrente : les fichiers servent seulement à illustrer ce site.
- Les photos de Gatineau-Ottawa montrent la région de l’entreprise ; les photos de technologie ne sont présentées comme aucun lieu.
- Préparation : téléchargées en JPEG depuis Unsplash le 2026-12-21, redimensionnées à 1920 px (bandeaux) ou 1280 px (sections) de large, métadonnées retirées, WebP qualité 74 (sharp). next/image les sert ensuite en AVIF ou WebP à la largeur de l’écran (`next.config.ts`).
- Exception : la bande photo pleine largeur de l’accueil (`parc-gatineau-belvedere-automne.webp`) est téléchargée le 2026-12-22 en JPEG original (6000 × 4000), réduite à 3840 px, métadonnées retirées, WebP qualité 90 (sharp), pour que next/image la serve nette jusqu’à 3840 px (écrans Retina et larges) en qualité 80 sans double compression visible.

## Liste

| Fichier | Sujet | Page | Source | Auteur | Licence |
| --- | --- | --- | --- | --- | --- |
| `public/images/region/parlement-vu-de-gatineau.webp` | Colline du Parlement et Château Laurier au crépuscule, vus du Musée canadien de l’histoire (Gatineau) | Accueil : bandeau principal | [Unsplash](https://unsplash.com/photos/a-castle-on-top-of-a-hill-in-the-snow-s7jAYRH09JU) | Nathan Guan | [Licence Unsplash](https://unsplash.com/license) |
| `public/images/region/musee-canadien-histoire.webp` | Musée canadien de l’histoire, à Gatineau, face à la rivière des Outaouais | À propos : bandeau | [Unsplash](https://unsplash.com/photos/canadian-museum-of-history-in-ottawa-X99mknX1KYU) | Mathias Reding | [Licence Unsplash](https://unsplash.com/license) |
| `public/images/region/colline-parlement-riviere.webp` | Colline du Parlement au-dessus de la rivière des Outaouais | À propos : section | [Unsplash](https://unsplash.com/photos/brown-and-white-concrete-building-near-green-trees-under-blue-sky-during-daytime-U-fJl3lTWJ4) | Chris DeSort | [Licence Unsplash](https://unsplash.com/license) |
| `public/images/region/parc-gatineau-belvedere-automne.webp` | Vue d’automne depuis un belvédère du parc de la Gatineau sur la vallée et la rivière des Outaouais (lieu indiqué sur Unsplash : centre des visiteurs du parc de la Gatineau, chemin Scott, Chelsea ; Fujifilm X-Pro2) | Accueil : bande photo avant l’appel à l’action | [Unsplash](https://unsplash.com/photos/autumn-landscape-with-colorful-trees-and-a-distant-river--LcotkzCgKY) | snap shoot (@s_napshoot) | [Licence Unsplash](https://unsplash.com/license) |
| `public/images/region/lac-pink-parc-gatineau.webp` | Lac Pink, parc de la Gatineau | Nous joindre : bandeau | [Unsplash](https://unsplash.com/photos/a-body-of-water-surrounded-by-trees-and-clouds-Am1na59m7zc) | Parham Barati | [Licence Unsplash](https://unsplash.com/license) |
| `public/images/tech/bureau-lumineux.webp` | Ordinateur portable sur un bureau en bois, devant une fenêtre | Accueil : rangée de photos | [Unsplash](https://unsplash.com/photos/black-and-gray-laptop-computer-beside-black-smartphone-GaBDdA63GcQ) | Roberto Nickson | [Licence Unsplash](https://unsplash.com/license) |
| `public/images/tech/code-ecrans.webp` | Code sur deux écrans, clavier rétroéclairé | Accueil : rangée de photos | [Unsplash](https://unsplash.com/photos/black-computer-keyboard-DuHKoV44prg) | Fotis Fotopoulos | [Licence Unsplash](https://unsplash.com/license) |
| `public/images/tech/ia-lumieres.webp` | Grille de lumières bleues (évoque l’IA et les données) | Accueil : rangée de photos | [Unsplash](https://unsplash.com/photos/blue-light-grid-pattern-NsnIr_oZssU) | HYEWON HWANG | [Licence Unsplash](https://unsplash.com/license) |
| `public/images/tech/serveurs-cables.webp` | Câbles réseau branchés à des serveurs | Services : bandeau | [Unsplash](https://unsplash.com/photos/a-bunch-of-blue-wires-connected-to-each-other-PSpf_XgOM5w) | Scott Rodgerson | [Licence Unsplash](https://unsplash.com/license) |
| `public/images/tech/odoo-portable.webp` | Mains au clavier d’un ordinateur portable | Services : Odoo | [Unsplash](https://unsplash.com/photos/a-laptop-computer-sitting-on-top-of-a-wooden-table-XWpq8gEvDpM) | Clay Banks | [Licence Unsplash](https://unsplash.com/license) |
| `public/images/tech/ia-circuit.webp` | Circuit électronique bleu foncé | Services : IA branchée sur Odoo | [Unsplash](https://unsplash.com/photos/close-up-of-dark-blue-circuit-board-pfR18JNEMv8) | Vishnu Mohanan | [Licence Unsplash](https://unsplash.com/license) |
| `public/images/tech/formation-atelier.webp` | Notes autocollantes sur un tableau blanc | Services : formation en IA | [Unsplash](https://unsplash.com/photos/a-wall-with-a-bunch-of-sticky-notes-on-it-fQOyF0D0cDU) | Jakub Żerdzicki | [Licence Unsplash](https://unsplash.com/license) |
| `public/images/tech/cybersecurite-circuit.webp` | Schéma de circuit lumineux | Services : cybersécurité | [Unsplash](https://unsplash.com/photos/teal-led-panel-EUsVwEOsblE) | Adi Goldstein | [Licence Unsplash](https://unsplash.com/license) |
| `public/images/tech/magasin-boutique.webp` | Intérieur d’une boutique | Services : automatisation en magasin | [Unsplash](https://unsplash.com/photos/modern-retail-store-interior-with-display-shelves-and-products-lkDZJL5psKU) | Zooey Li | [Licence Unsplash](https://unsplash.com/license) |
| `public/images/tech/marketing-tableau-de-bord.webp` | Tableau de bord de statistiques sur un portable | Services : marketing | [Unsplash](https://unsplash.com/photos/laptop-computer-on-glass-top-table-hpjSkU2UYSU) | Carlos Muza | [Licence Unsplash](https://unsplash.com/license) |

## Retirées

- `public/images/gatineau-ottawa.webp` (« Ottawa skyline 2018 », Dennis G. Jarvis, CC BY-SA 2.0) : retirée le 2026-12-21. La licence CC BY-SA exige un crédit et le partage à l’identique ; le bandeau d’accueil utilise maintenant une photo sous licence Unsplash du même point de vue.
- Première photo d’accueil (Unsplash, hors de la région) et anciennes images automobiles : retirées le 2026-12-21 (voir `docs/ASSETS.md`).
