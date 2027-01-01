# Cana Impex Group inc.

Site Next.js bilingue des services numériques de Cana Impex Group inc. : « La techno des grands, à la taille des PME. » Le français est à la racine (`/`), l’anglais sous `/en`. Pages : accueil, services, à propos, nous joindre, conditions et confidentialité, dans les deux langues ; soutien et intégration Odoo, en français seulement pour l’instant.

## Développement

Utiliser Node.js 24, puis `npm ci` et `npm run dev`.

- Textes, titres, descriptions, adresses des pages et services : `lib/content.ts` ; page Odoo : `lib/odoo.ts`
- Conditions et politique de confidentialité (modèles à faire valider) : `lib/legal.ts`
- Composants publics : `components/`, styles et variables de marque : `styles/global.css`
- Scène 3D des services de l’accueil : `components/ServicesScene.tsx` (défilement, survol, clavier), `lib/services-scene.ts` (plateau, caméra, lumière), `lib/services-objects.ts` (un objet par service)
- Visuels 3D sous la scène : textes dans `components/ServicesRow.tsx`, images rendues par `node scripts/render-row-visuals.mjs`
- Logo, favicons, icônes d’application et images Open Graph : `npm run brand:export` (voir [docs/BRAND.md](docs/BRAND.md))

Le formulaire prépare un courriel à `info@canaimpex.com`. Le visiteur peut le relire et le copier avant de l’envoyer avec sa messagerie. `NEXT_PUBLIC_SITE_URL` définit l’origine canonique. Les anciennes adresses sont redirigées dans `next.config.ts` (voir [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)).

## Dev Factory

L’usine de développement est branchée en sous-module privé `.devfactory` (dépôt `devfactory-cana`, branche `canaimpex`). Après un clonage : `git submodule update --init`, puis `bash .devfactory/bootstrap.sh` installe les commandes `factory-*` dans `.claude/commands/`, les skills dans `.claude/skills/` et le dossier de travail `.factory/`. Le site ne dépend pas de `.devfactory` : la CI GitHub et Vercel se construisent sans lui.

## Livraison

Vérifier `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` et `npm run test:e2e` avant la pull request vers `main`. Vercel prépare un aperçu de branche ; le propriétaire valide l’aperçu puis fusionne.

## Photographie

Les photos (bandeaux et sections de l’accueil, des services, d’À propos et de Nous joindre) sont dans `public/images` : la région de Gatineau-Ottawa dans `region/`, la technologie et le travail dans `tech/`. Textes alternatifs français et anglais : `lib/images.ts`. Chaque fichier est crédité dans [docs/credits-images.md](docs/credits-images.md) (source, auteur, licence) ; `npm test` échoue s’il en manque un. Seules les licences Unsplash, Pexels, CC0 ou domaine public sont permises.
