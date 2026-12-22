---
description: Lance une vague : un worker par tâche, branche dédiée, jamais main
---
Lis `.factory/plans/vague-N.md`. Pour chaque tâche : une branche de travail dédiée (jamais `main`), un worker avec le modèle/effort du rôle.
Chaque worker note ses corrections dans `.factory/corrections.md` (skill `suivi-corrections`). Aucun push sans accord de l'humain.
Quand la vague finit, enchaîne avec `/factory-wave-review`.
