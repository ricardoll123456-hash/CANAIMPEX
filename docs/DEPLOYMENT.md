# Déploiement et retour arrière

Dépôt `ricardoll123456-hash/CANAIMPEX`, projet Vercel `canaimpex`, production `https://canaimpex.vercel.app`. La branche `main` va en production ; chaque branche reçoit un aperçu Vercel, protégé et marqué `noindex`. Vercel utilise Next.js à la racine, Node.js 24, `npm ci` et `npm run build`.

## Adresses

Le français est servi à la racine (`/`, `/services`, `/services/odoo`, `/a-propos`, `/nous-joindre`, `/conditions`, `/confidentialite`), l’anglais sous `/en` (`/en/services`, `/en/about`, `/en/contact`, `/en/terms`, `/en/privacy`). `proxy.ts` réécrit les adresses françaises vers le segment interne `[locale]=fr` et redirige `/fr/...` vers la racine. Les anciennes adresses (site de décembre 2026 avec l’anglais à la racine, pages automobiles, ancien studio, ancien site statique) sont redirigées de façon permanente (308) dans `next.config.ts`. Les balises `hreflang` sont `fr-CA`, `en-CA` et `x-default` (français). La page `/services/odoo` n’a pas encore de version anglaise : elle n’a donc aucune balise `hreflang`, son bouton EN mène à `/en/services#odoo`, et `/en/services/odoo` y redirige de façon temporaire (307). Pour ajouter l’anglais : donner une adresse à `routes.odoo.en` dans `lib/content.ts`, écrire le texte, puis retirer cette redirection de `next.config.ts`.

## Environnement

Voir `.env.example`. `NEXT_PUBLIC_SITE_URL` définit l’origine canonique. `INQUIRY_DELIVERY_MODE=email` est le réglage de lancement : le formulaire prépare un courriel dans le navigateur et le visiteur l’envoie avec sa messagerie. L’API `/api/contact` refuse l’envoi dans ce mode.

Pour activer plus tard l’envoi côté serveur : vérifier un domaine dans Resend, définir `RESEND_API_KEY`, `QUOTE_FROM_EMAIL`, `QUOTE_TO_EMAIL`, `RATE_LIMIT_SALT` et les variables Upstash (ou `KV_REST_API_URL` / `KV_REST_API_TOKEN`), passer `INQUIRY_DELIVERY_MODE=server`, puis tester la réception réelle dans les deux langues sur un aperçu avant la promotion.

Variables publiques facultatives, lues à la compilation (redéployer après un changement) :

- `NEXT_PUBLIC_PORTAL_URL` : lien « Espace client » de l’en-tête et du pied de page, caché tant que la variable est vide (prévu : `https://portail.canaimpex.com/web/login`).
- `NEXT_PUBLIC_GSC_VERIFICATION` : jeton de la balise de vérification de Google Search Console.
- `NEXT_PUBLIC_GA_ID` : identifiant Google Analytics 4. Il ajoute les domaines de Google au CSP ; le script ne se charge qu’après le consentement à la mesure d’audience.

## Témoins et mesure d’audience

La bannière (`components/Consent.tsx`) garde le choix 6 mois dans le stockage local (`cana-consent`). Vercel Web Analytics et Speed Insights (`components/Measurement.tsx`) ne se chargent qu’après le consentement à la mesure d’audience ; il faut aussi les activer dans le tableau de bord Vercel du projet. Le lien « Gérer mes témoins » du pied de page rouvre les choix ; un retrait recharge la page sans les outils et supprime les témoins de Google Analytics.

Le studio Sanity et les variables `SANITY_*` / `NEXT_PUBLIC_SANITY_*` ne sont plus utilisés depuis le 2026-12-21. L’intégration Sanity peut être détachée du projet Vercel.

## Retour arrière

Restaurer d’abord le déploiement de production précédent avec la fonction de retour arrière de Vercel, puis annuler la fusion par un nouveau commit (`git revert -m 1 <commit-de-fusion>`) plutôt que de réécrire `main`.
