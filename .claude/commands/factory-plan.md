---
description: Découpe la demande en vagues d'histoires (humain valide la spec)
---
1. Reprends la demande de l'humain. Utilise le skill `bmad-pont` pour écrire une spec courte dans `.factory/specs/`.
2. STOP : l'humain valide la spec avant toute suite.
3. Découpe en vagues. Dans une vague, seules les tâches indépendantes tournent en parallèle.
4. Pour chaque tâche : rôle, modèle/effort selon `.devfactory/agents/roles.md`. Écris le plan dans `.factory/plans/vague-N.md`.
