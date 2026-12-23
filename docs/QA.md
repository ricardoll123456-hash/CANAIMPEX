# Vérifications — refonte de marque (2026-12-21)

| Contrôle | Commande |
| --- | --- |
| Types, lint | `npm run typecheck`, `npm run lint` |
| API de contact (validation, limites, idempotence) | `npm test` |
| Compilation de production | `npm run build` |
| Parcours navigateur, SEO, redirections, axe en clair et en sombre | `npm run test:e2e` |
| Poids de l’accueil | `node scripts/measure-bundles.mjs` (serveur local lancé) |

Les tests de bout en bout vérifient, pour les 12 pages publiques : la langue (`fr-CA` / `en-CA`), un seul H1, l’adresse canonique, les trois `hreflang`, l’image Open Graph, la navigation, le logo SVG, et l’absence de violation axe sérieuse ou critique dans les deux thèmes. Ils vérifient aussi l’absence de tout texte automobile et de tout prix, le formulaire (relecture, correction, copie, aucune requête réseau), le changement de langue avec brouillon, le menu mobile au clavier, l’absence de défilement horizontal à 360 px, les redirections 308, le plan du site, `robots.txt` et le manifeste. Un test vérifie enfin que chaque page situe l’entreprise à Gatineau, dans la Région de la capitale nationale (pied de page, accueil, Nous joindre, description meta et Open Graph d’À propos, JSON-LD), et qu’aucune ne mentionne Montréal, même dans le code HTML. D’autres tests vérifient que l’adresse de contact est info@canaimpex.com : carte Courriel et lien `mailto`, destinataire et lien de messagerie du formulaire relu en français et en anglais, JSON-LD, Conditions et Confidentialité. Ils vérifient aussi qu’aucune page ne contient l’ancienne adresse Gmail.

Lighthouse 12 (compilation de production locale, 12 pages, mobile puis bureau) : performance 97 à 98 sur mobile et 100 sur bureau, accessibilité, bonnes pratiques et SEO à 100, CLS à 0. Un test vérifie aussi que la bannière de témoins ne charge aucun outil facultatif avant un choix.

Photos (2026-12-21) : `npm test` vérifie que chaque fichier de `public/images` figure dans `docs/credits-images.md` avec une source, un auteur et une licence permise, que chaque photo de `lib/images.ts` existe à la taille déclarée (1920 px au plus) et a un texte alternatif français et anglais. Les tests de bout en bout chargent l’accueil, les services, À propos et Nous joindre en français et en anglais, au bureau (1440 px) et sur mobile (390 px) : chaque image se décode (aucune image cassée ni réponse 4xx/5xx), aucune erreur JavaScript ni console, une seule image préchargée par page (le bandeau) et toutes les autres en chargement différé.

Lighthouse 12.8, compilation de production locale, `develop` puis cette branche (accueil, services, À propos, Nous joindre, accueil anglais) : performance 96 à 99 sur mobile et 100 sur bureau, accessibilité, bonnes pratiques et SEO à 100, CLS à 0. LCP mobile simulé de 2,2 à 2,8 s (avant : 2,5 à 3,2 s), LCP bureau de 0,58 à 0,62 s (avant : 0,54 à 0,56 s).

Limites : les tests axe ne remplacent pas un essai avec lecteur d’écran ni sur iPhone physique. Les mesures de terrain (LCP, INP, CLS) exigent du trafic réel.

Scène 3D des services (2026-12-23) : `tests/e2e/services-scene.spec.ts` vérifie que les six services restent du HTML complet en français et en anglais, que la 3D se télécharge seulement à l’approche de la section, que le défilement, la souris et la touche Tab mettent le bon service en avant, que le rendu s’arrête hors écran, que le défilement ne décale pas la mise en page, et que tout reste lisible en mouvement réduit, sans WebGL et sans JavaScript. `tests/e2e/mobile.spec.ts` couvre le téléphone (WebKit et Chromium).

JavaScript transféré sur l’accueil : 163,2 Ko avant, 164,5 Ko après au chargement, puis 147 Ko de plus à l’approche de la section. Lighthouse 12 (compilation locale, médiane de 3 passages, `develop` puis cette branche) : performance 96 et 96 sur mobile, 100 et 100 sur bureau ; accessibilité, bonnes pratiques et SEO à 100 ; CLS à 0. Lighthouse ne défile pas : ces notes n’incluent pas le chargement de la 3D. Mesuré à part au bureau, ce chargement cause des tâches de 57 et 58 ms, ou de 71 et 88 ms avec le processeur ralenti quatre fois, puis la scène tient 60 images par seconde sur un Mac.

Sans carte graphique (machine virtuelle, bureau à distance, pilote bloqué, CI), le processeur devrait dessiner la scène : la première image fige alors toute la page pendant plusieurs secondes. Le site le détecte avant de télécharger la 3D et affiche la grille simple (`lib/webgl.ts`). Avec une carte graphique trop lente, la scène baisse sa résolution, puis ne bouge plus que pour changer de service. `node scripts/measure-scene.mjs` mesure ce que la scène coûte au reste de la page. Les navigateurs de test n’ont pas de carte graphique : `tests/e2e/scene-3d.spec.ts` leur en fait annoncer une pour dessiner la vraie scène, après tous les autres tests.
