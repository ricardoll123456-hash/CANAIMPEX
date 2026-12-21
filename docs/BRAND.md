# Identité de marque — Cana Impex Group inc. (v1, 2026-12-21)

Slogan : « La techno des grands, à la taille des PME. » / « Big-company tech, sized for small business. » Ligne d’appui : « Un seul interlocuteur. Zéro jargon. »

## Logo (piste C)

Trois barres obliques inclinées à 24° (la courte en couleur), « Cana Impex » en Manrope 800 et « GROUP INC. » espacé. Le mark seul (les trois barres sur carré marine arrondi) sert de favicon et d’icône d’application. Zone de protection : la hauteur du C. Taille minimale du logo complet : 120 px.

Tous les fichiers de `public/brand` (et `public/favicon.ico`) sont générés par `npm run brand:export` à partir de la géométrie des barres et des polices de marque, vectorisées : aucune police système n’est nécessaire.

| Fichier | Usage |
| --- | --- |
| `logo-reverse.svg` | En-tête et pied de page (fond marine) |
| `logo-primary.svg`, `logo-420.png`, `logo-840.png` | Fonds clairs, documents |
| `mark.svg`, `mark-reverse.svg` | Mark seul |
| `favicon.svg`, `favicon-32.png`, `/favicon.ico` | Onglet du navigateur |
| `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | Icônes d’application (manifeste) |
| `og-fr.jpg`, `og-en.jpg` | Partage Open Graph, avec le slogan |

## Couleurs

| Nom | HEX | Usage |
| --- | --- | --- |
| Marine nuit | `#07162D` | Signature, en-tête, pied de page, fond du mode sombre |
| Bleu fleuve | `#164DCE` | Boutons, liens, étiquettes |
| Blanc | `#FFFFFF` | Fond principal |
| Bleu ciel | `#6D9DFF` | Barre du logo, liens en mode sombre ; jamais de texte sur blanc |
| Encre | `#0B1424` | Titres |
| Ardoise | `#51566C` | Texte courant |
| Brume | `#F4F6FA` | Fonds de section |
| Trait | `#E0E3EC` | Bordures 1 px |

Les variables `--cig-*` de `styles/global.css` reprennent ces valeurs. Les rôles (`--bg`, `--text`, `--heading`, `--link`…) changent avec `prefers-color-scheme` pour le mode sombre. Contrastes vérifiés (WCAG AA) : ardoise sur blanc 7,0:1, bleu fleuve sur blanc 6,3:1, blanc sur bleu fleuve 6,3:1, bleu ciel sur marine 6,6:1. Les tests axe passent en clair et en sombre.

## Typographie et style

Manrope (variable, 400 à 800) pour tout le texte ; Instrument Serif italique pour 1 à 5 mots d’un titre seulement. H1 `clamp(42px, 7vw, 84px)`, H2 `clamp(30px, 4.4vw, 46px)`, H3 22 px, texte 16 à 18 px, boutons pilule 15 px avec ↗. Cartes à 16 px d’arrondi et trait de 1 px, aucune ombre portée ni dégradé. Grille de 8 px, contenu de 1160 px au maximum. Icônes Lucide, trait de 1,75 px. Photos : réelles, lumineuses, plein cadre. Bandeaux (accueil, services, À propos, Nous joindre) sous un voile marine uni à 62 % ; photos de section sans voile, à 16 px d’arrondi. Accueil : la colline du Parlement vue de Gatineau. Région de la capitale nationale (Gatineau, rivière des Outaouais, parc de la Gatineau, Musée canadien de l’histoire) ou technologie et travail ; aucun véhicule, logo ni visage reconnaissable mis en avant. Licences et crédits : [credits-images.md](credits-images.md).

## Voix

Vouvoiement chaleureux, phrases courtes, le bénéfice avant la techno, des faits plutôt que des adjectifs. On promet seulement le vérifiable. Aucun témoignage inventé : l’emplacement prévu (`testimonial` dans `lib/content.ts`) reste vide tant qu’un vrai client n’a pas donné son accord écrit. Aucun prix de forfait n’est publié sur le site.
