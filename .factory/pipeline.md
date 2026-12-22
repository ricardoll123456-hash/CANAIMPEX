# Pipeline commun

Tout projet suit ces 8 étapes, dans cet ordre. Seules les valeurs propres au projet (dépôt, branches, URL, réglages) vont dans la branche du projet, jamais dans `main`. Aucune donnée de projet et aucun secret ici.

| # | Étape | Critère d'entrée | Critère de sortie | Preuve mesurable (source) |
|---|---|---|---|---|
| 1 | Développement | Spec validée, branche de travail dédiée (jamais `main`) | Changement complet sur la branche, tests locaux faits | Worktree, état et sessions d'agents (Orca : `worktree ps`) |
| 2 | Revue indépendante | Étape 1 terminée | Relecture par quelqu'un d'autre que l'auteur, corrections faites | Sessions d'agents du worktree, approximation seulement (Orca) ; corrections dans `.factory/corrections.md` |
| 3 | Pull request | Revue faite | PR ouverte vers `main`, description complète | PR liée au worktree (Orca / GitHub) |
| 4 | Contrôles automatiques | PR ouverte | Tous les checks verts | État des checks de la PR (GitHub ; Orca `checksStatus`) |
| 5 | Déploiement en environnement de test | Checks verts, autres équipes prévenues | Branche `test` reconstruite et déployée avec la fusion de la PR | Non mesurable |
| 6 | Validation de Ricardo | Résultats visibles sur le test | Accord explicite de Ricardo | Non mesurable |
| 7 | Fusion dans `main` | Accord de Ricardo (étape 6) | PR fusionnée dans `main` | PR à l'état fusionné et date de fusion (GitHub) |
| 8 | Production | `main` à jour, accord de Ricardo | Version en production, vérifiée | Non mesurable |

## Règles

- Les étapes 6, 7 et 8 exigent l'accord de Ricardo. Aucun agent ne les franchit seul.
- Si la plateforme de test reconstruit la base à chaque push sur `test` (installations des autres effacées) : prévenir les autres équipes avant.
- La branche `test` reçoit la fusion de la PR, pas une avance rapide depuis la branche de travail.
- « Non mesurable » reste écrit tel quel tant qu'aucune source fiable n'existe (règle 6 de `regles.md`) : aucun chiffre inventé.
- Les rôles et modèles par étape suivent `agents/roles.md`.
- Dans les mesures, les chantiers d'un même projet se regroupent par préfixe : le nom sans son dernier segment « -xxx » (`alpha-revue` → `alpha`), seulement si au moins 2 chantiers du même dépôt le partagent ; au moindre doute, lignes séparées.
