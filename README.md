# Cana Impex Group inc.

Site Next.js bilingue. L’accueil anglais est accessible à `/`, sa version française à `/fr`. Les deux langues proposent les pages `/automobile`, `/digital`, `/contact`, `/privacy` et `/terms`. Les anciennes URL de devis et de catégorie redirigent vers une demande automobile.

## Développement

Utiliser Node.js 24, puis `npm ci` et `npm run dev`. Les textes des activités sont dans `lib/divisions.ts`, les libellés dans `lib/content.ts` et les composants publics dans `components/`. Le contenu de la nouvelle vitrine est versionné dans Git. Les guides de la version automobile sous `docs/` et les données de l’ancien studio concernent la version d’octobre.

Le formulaire prépare un courriel à relire et à envoyer dans la messagerie du visiteur. Configurer `QUOTE_TO_EMAIL` avec une adresse de réception publique et `NEXT_PUBLIC_SITE_URL` avec l’origine canonique. Le visiteur peut copier son texte si sa messagerie limite la longueur des liens.

## Livraison

Les stories partent de leur épopée et y reviennent. Vérifier `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` et `npm run test:e2e` avant la PR de l’épopée vers `develop`. Vercel prépare un aperçu de branche. Les promotions passent ensuite par `test` puis `main`.

La configuration BMAD 7.2.1 réside dans `_bmad/` et le plan dans [le dossier de l’épopée](_bmad-output/plan-e1-groupe.md). Pour installer les compétences Codex dans un nouveau checkout, utiliser les commandes suivantes, puis vérifier avec `bmad status` dans Codex.

```sh
npx skills add 'bmad-code-org/BMAD-METHOD/skills/core-tools#v7.2.1' --skill '*' -a codex
npx skills add 'bmad-code-org/BMAD-METHOD/skills/method#v7.2.1' --skill '*' -a codex
```

## Photographies

Photographies d’illustration sous [licence Unsplash](https://unsplash.com/license).

- [Montréal, Samuel Charron](https://unsplash.com/photos/AbhdkaNGnRM)
- [Automobile, George Barros](https://unsplash.com/photos/3ZdKPcSQRIs)
- [Tableau de bord, Carlos Muza](https://unsplash.com/photos/hpjSkU2UYSU)
- [Travail en équipe, Annie Spratt](https://unsplash.com/photos/QckxruozjRg)
