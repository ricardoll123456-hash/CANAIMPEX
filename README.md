# Cana Impex Group inc.

Site Next.js bilingue des services numériques de Cana Impex Group inc. : « La techno des grands, à la taille des PME. » Le français est à la racine (`/`), l’anglais sous `/en`. Pages : accueil, services, à propos, nous joindre, conditions et confidentialité, dans les deux langues.

## Développement

Utiliser Node.js 24, puis `npm ci` et `npm run dev`.

- Textes, adresses des pages et services : `lib/content.ts`
- Conditions et politique de confidentialité (modèles à faire valider) : `lib/legal.ts`
- Composants publics : `components/`, styles et variables de marque : `styles/global.css`
- Logo, favicons, icônes d’application et images Open Graph : `npm run brand:export` (voir [docs/BRAND.md](docs/BRAND.md))

Le formulaire prépare un courriel à `canaimpexgroup@gmail.com`. Le visiteur peut le relire et le copier avant de l’envoyer avec sa messagerie. `NEXT_PUBLIC_SITE_URL` définit l’origine canonique. Les anciennes adresses sont redirigées dans `next.config.ts` (voir [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)).

## Livraison

Vérifier `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` et `npm run test:e2e` avant la pull request vers `main`. Vercel prépare un aperçu de branche ; le propriétaire valide l’aperçu puis fusionne.

## Photographie

Accueil : la colline du Parlement et la rivière des Outaouais vues du Musée canadien de l’histoire, à Gatineau. [« Ottawa skyline 2018 », Dennis G. Jarvis](https://commons.wikimedia.org/wiki/File:Ottawa_skyline_2018.jpg) ([original sur Flickr](https://www.flickr.com/photos/archer10/29953655287)), sous [licence CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/). Recadrée à 1920 × 1098 px, légèrement adoucie et compressée en WebP ; cette version modifiée est diffusée sous la même licence. Détails dans [docs/ASSETS.md](docs/ASSETS.md).
