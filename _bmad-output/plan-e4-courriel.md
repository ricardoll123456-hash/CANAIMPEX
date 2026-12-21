---
title: 'E4 · Adresse publique de contact : info@canaimpex.com'
type: fix
ticket: ''
created: '2026-12-21'
status: built
baseline_revision: '683980d'
route: oneshot
route_source: pinned
risk: low
review: quick
review_source: pinned
lenses_ran: [quick]
review_loop_iteration: 0
context: ['plan-e2-marque.md', 'plan-e3-gatineau.md', 'demande du propriétaire du 2026-12-21']
---

<frozen-after-approval reason="human-owned intent">

## Intent

L’adresse publique de contact de Cana Impex Group inc. est info@canaimpex.com, et non plus l’ancienne adresse Gmail. Le site doit l’afficher partout et le formulaire doit l’utiliser comme destinataire. La variable Vercel `QUOTE_TO_EMAIL` vaut maintenant info@canaimpex.com.

</frozen-after-approval>

## Acceptance Criteria

- Nous joindre / Contact (FR et EN) : la carte Courriel affiche info@canaimpex.com avec le lien `mailto:info@canaimpex.com`.
- Le formulaire, à l’étape de relecture, affiche le destinataire info@canaimpex.com et le lien « Ouvrir ma messagerie » / « Open my email app » s’adresse à info@canaimpex.com, en FR et en EN.
- Conditions et Confidentialité (FR et EN) : les questions sur les conditions, la protection des renseignements personnels et la Loi 25 vont à info@canaimpex.com.
- JSON-LD (`Organization` et `ProfessionalService`) : `email` vaut info@canaimpex.com.
- L’adresse de contact reste dans la constante `email` de `lib/content.ts`. L’envoi côté serveur (inactif) lit `QUOTE_TO_EMAIL` et, si elle est vide, utilise cette constante.
- Aucune occurrence de l’ancienne adresse Gmail dans le dépôt. Un test de bout en bout vérifie qu’aucune des 12 pages ne la contient, même dans le code HTML.
- Captures Playwright FR et EN de l’aperçu Vercel (carte Courriel, relecture du formulaire) jointes à la PR.
- Rien d’autre ne change : ni les textes, ni les forfaits, ni leurs prix.

## Code Map

- `lib/content.ts` : constante `email`, utilisée par Nous joindre (`components/Pages.tsx`), le formulaire (`components/ProjectForm.tsx`, prop `recipient`), les textes juridiques (`lib/legal.ts`) et le JSON-LD (`lib/structured-data.ts`).
- `lib/leads.ts` : destinataire de l’envoi côté serveur (`QUOTE_TO_EMAIL`, sinon `email`).
- `.env.example`, `README.md` : valeur documentée.
- `tests/e2e/website.spec.ts`, `tests/leads.test.ts` : vérifications.

## Stories

### E4.1 · info@canaimpex.com comme adresse publique

Remplacer l’ancienne adresse Gmail par info@canaimpex.com dans la constante `email`, `.env.example`, le README et les tests ; faire retomber `QUOTE_TO_EMAIL` sur la constante ; ajouter le test de bout en bout du formulaire et de la carte Courriel en FR et en EN, et celui de l’absence de l’ancienne adresse sur les 12 pages.

## Plan Change Log

- 2026-12-21 · `plan-e2-marque.md` mentionnait l’ancienne adresse dans ses critères : remplacée par info@canaimpex.com pour qu’aucune occurrence ne reste dans le dépôt.

## Review Triage Log
