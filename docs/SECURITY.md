# Sécurité et maintenance

Les secrets restent dans Vercel ou dans un `.env.local` ignoré par Git. Le navigateur ne reçoit aucune clé Resend, aucun jeton Redis ni le sel de limitation.

L’API `/api/contact` applique une validation partagée, une limite de taille et une vérification d’origine. Le mode serveur ajoute un pot de miel, une limitation de débit, des verrous de concurrence et l’idempotence du fournisseur. En mode courriel (production), le formulaire n’envoie rien au serveur.

Les réponses incluent CSP, HSTS, `nosniff`, une politique de référent et une politique de permissions. Le CSP n’autorise que l’origine du site (aucun script tiers ni mesure d’audience) et `frame-ancestors 'none'`. Le rendu de Next.js exige `unsafe-inline` pour les scripts et les styles, mais pas `unsafe-eval`.

Mettre à jour les dépendances sur une branche de revue, conserver le fichier de verrouillage et relancer la compilation et la suite navigateur. Ne pas appliquer `npm audit fix --force` sans revue de compatibilité.
