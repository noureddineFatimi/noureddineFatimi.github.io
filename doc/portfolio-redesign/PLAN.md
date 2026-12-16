# Plan de refonte et suivi des décisions

**Point de reprise au 16 décembre 2026** — **L01 clôturé, Conversation 05 — L-IA ouverte.**
Après la revue indépendante 04.3, Noureddine a validé [working-02](QA.md#l011).
La version applicative `68341d1` est poussée sur `feat/portfolio-redesign`.
[Preview de L01](QA.md#preview-de-l01) déployée, rendu protégé par SSO.
Les décisions de [DESIGN](DESIGN.md) portent sur le Header et le Hero.
Prochaine intervention sur le chat, sans fusion sur `main`.

[AGENTS](../../AGENTS.md) définit le cycle de travail. [BRIEF](BRIEF.md) cadre
le produit, [DESIGN](DESIGN.md) l’interface et [QA](QA.md) les preuves.
Conserver les identifiants même si l’ordre change. Seule une décision humaine
permet d’inscrire « Validé » avec date, périmètre et référence de la décision.

## Phases de préparation

| ID et état | Objectif, périmètre et livrable | Dépendances, fichiers et exclusions | Sortie attendue |
| --- | --- | --- | --- |
| P00 · Préparation rapportée | Préparer branche, Preview et skill. Repères communiqués dans BRIEF. | Dépôt initial, `.agents/skills/frontend-design/` et `skills-lock.json`. Aucune refonte. | Branche et skill présents localement. Correspondance distante à confirmer par REF-01. |
| P01 · Audit terminé selon le rapport, A+ validée | Explorer structure, rendu en production et directions. Constats repris dans QA. | P00, README, `app/` et `components/` en lecture. Aucune correction. | Orientation A+ actée. Mesures historiques à reproduire via REF-02. |
| P02 · Validée le 16 décembre 2026, révision 02.1 incluse | Produire les cinq documents et relier décisions, lots et critères. | P01, `AGENTS.md` et quatre Markdown sous `doc/portfolio-redesign/`. Versionnement limité à ces documents. Aucun code, test applicatif, appel au chat ou capture. | DOC-01 et DOC-02 réussis. Validation humaine définitive reçue. |
| P03 · Validée et clôturée le 16 décembre 2026 | Figer un état technique et visuel reproductible et classer les anomalies. | Après P02, archive de `d613cd3`. QA, PLAN et [34 captures locales](captures/P03/d613cd3/) uniquement. Aucun correctif. | REF-01 à REF-03 réussis sur le périmètre documenté. Limites acceptées en 03.1. Les échecs et blocages restent consignés dans QA. |

Un défaut mesuré en P03 peut faire partie de la référence. Ne pas exiger que
la refonte soit déjà réalisée pour clôturer l’inventaire. Si un contrôle utile
est bloqué, ne pas conclure à l’absence de régression sur ce point.

### Conséquences de P03 pour les lots

- **L01** — A02, A05 et A06 reproduites. A07 confirmée pour le menu,
  partielle pour les ancres. Comparer le premier écran, la netteté du nom,
  les contrastes et la navigation à la même référence. Rejouer le chat et
  les sections adjacentes après tout changement de tokens. Tant que E01 reste
  ouvert, conserver le téléchargement existant et différer les nouveaux accès.
- **L-IA** — A04 et A08 à A10 reproduites. Inclure l’alerte d’historique
  hors de la zone visible, le dernier message long et la reprise après 429
  dans la revue. Garder L06 fermé en attendant L-IA et E07.
- **L02 et L04** — A01 reproduite. Comparer séparément la position des projets
  et la hauteur des compétences. Revoir avec L03 les liens « Code » répétés
  dans les projets et les expériences. **L05** — A03 partielle, distinguer dépassement
  de colonne et défilement horizontal du document. Coordonner A04 avec L-IA.
- **Portée** — Aucun blocage technique constaté pour travailler localement sur
  L01 selon ce protocole. Les écarts préexistants restent à suivre. Pour vérifier
  une Preview, prévoir un accès Vercel autorisé et maintenir les interceptions.
  La simulation ne valide aucun service distant.

## Ordre proposé et suivi des lots

Les chemins de composants ci-dessous sont relatifs à `components/`. Les fichiers
cités sont des candidats à inspecter. Revoir le périmètre avant toute modification.
Chaque lot fournit aussi un relevé QA et une mise à jour du présent plan.

| ID | Dépendances | État | Critères propres dans [QA](QA.md) |
| --- | --- | --- | --- |
| L01 | P03 et E02 validées | Working-02 validé et lot clôturé le 16 décembre 2026, `68341d1` | [UI-01 à UI-04 et L01-R01](QA.md#l011) |
| L-IA | L01 pour les tokens, référence chat de P03 | Ouvert le 16 décembre 2026, cadrage de la Conversation 05 | CHAT-01, CHAT-02, CHAT-03, CHAT-04, CHAT-05, CHAT-06 |
| L02 | L01 et E03, E04 pour les cas présentés | À faire | WORK-01, WORK-02 |
| L03 | L02 pour l’ordre, E01 et E05 pour les faits | À faire | EXP-01 |
| L04 | L02 pour les renvois, E06 pour les justificatifs | À faire | EXPERT-01, CERT-01 |
| L05 | L01, E01 pour toute évolution du CV, coordination avec L-IA | À faire | CONTACT-01, FOOT-01 |
| L06 | L01 et L-IA validés, décision E07 positive | Optionnel, accès non autorisé à ce stade | ENTRY-01, CHAT-01 à CHAT-06 |
| L-TECH | P03 et mandat distinct pour les sujets retenus | À instruire séparément | TECH-01, TECH-02 |
| V01 | Lots retenus revus, écarts et backlog arbitrés, Preview identifiée | En attente | FINAL-01, FINAL-02 |
| PUB | V01 validée et autorisation explicite de publication | En attente | PUB-01 |

Pour chaque lot de code, appliquer GIT-01 et RUN-01 à RUN-05 selon les conditions
de QA. Pour les lots UI, ajouter RESP-01, VIS-01 et A11Y-01 à A11Y-04,
y compris sur les sections adjacentes. Refaire les contrôles touchés lors de la
vérification Preview. Un blocage de L-IA interdit la promotion depuis le hero.
L02 à L05 peuvent avancer selon leurs propres dépendances.

### L01 — Fondations, Header et Hero

**E02 · Validé le 16 décembre 2026, Conversation 04, pour L01.**

| Élément | Texte et destination retenus |
| --- | --- |
| h1 unique | Noureddine El Fatimi |
| Intitulé | Software Engineer — Full-stack & Applied AI |
| Résumé | I build business applications, interactive dashboards and AI assistants that help people work with complex data and make better decisions. |
| Action principale | View selected work → `#projects` |
| Action secondaire | Get in touch → `#contact` |

Conserver le portrait existant et les liens GitHub, LinkedIn et courriel.
Harmoniser titre et description des métadonnées. Contact et Footer attendent
L05. La disponibilité et la recherche éventuelle d'un poste restent à confirmer
séparément. E01 reste ouvert, nouveaux accès au CV reportés à L05.

**L01.1 · Signature du Header.** La revue 04.1 a identifié un risque de
rechargement. La comparaison en 04.2 confirme la perte du brouillon sur
working-01. Le retour vers `/` conserve désormais le document, ferme le menu
et remet la page en haut. Aucun changement du chat ni de la bascule responsive.
Voir [le diagnostic comparatif et les limites](QA.md#l011).

**Validation humaine du 16 décembre 2026.** [Rendus working-02](captures/L01/working-02/) et
[rendus initiaux conservés](captures/L01/working-01/) sur la base
`788d7ef`, sans commit applicatif. La composition avec portrait proche du nom
réserve la deuxième colonne au fonctionnement de l’assistant. Sur téléphone,
les profils précèdent le schéma. Le cadrage, le rythme, le pétrole dans les
deux thèmes, la police système et les branches facultatives sont retenus.
Le fond change encore à Skills et le lanceur conserve sa couleur antérieure.
Garder A03 pour L05 et A04, A08 à A10 pour L-IA, ainsi que A06 dans les
composants concernés. Tenir compte en L02 de la place prise par le schéma
empilé, surtout sur tablette. Voir [mesures et limites](QA.md#l01).

- **Livrer** une hiérarchie de tokens commune, les deux thèmes, le header compact
  et un hero qui identifie immédiatement l’auteur. Premier accès vers les projets.
- **Fichiers possibles** — `app/globals.css`, `app/layout.tsx`, `header.tsx`,
  `hero.tsx`, `ui/blurMotion.tsx` et `ui/button.tsx`.
- **Exclure** la réorganisation de la page, tout nouveau déclencheur du chat et
  tout nouveau lien CV non validé. Le schéma descriptif reste autonome.
  Si E01 demeure ouvert, reporter les accès CV au lot L05 et le noter ici.

**Étapes internes de L01**

1. Explorer et comparer les palettes, familles typographiques et compositions
   de DESIGN sur les textes réels. Justifier la piste à essayer.
2. Limiter l’implémentation aux fondations, au Header et au Hero. Traiter
   le h1, le flou initial, le mouvement réduit, le focus, les contrastes,
   les attributs ARIA du menu, Échap et les ancres.
3. Effectuer les vérifications techniques et visuelles transversales et les
   contrôles UI-01 à UI-04. Vérifier les effets des tokens partagés sur le reste
   de la page. Consigner les résultats et les limites dans QA.
4. Présenter les rendus desktop et mobile, chacun en thème clair et sombre,
   avec les dimensions testées et les mesures de contraste.
5. Faire une revue critique des quatre rendus au regard du BRIEF et recueillir
   la validation humaine des choix graphiques. Si une correction est demandée,
   vérifier et présenter à nouveau les rendus concernés.

La référence retenue figure dans [DESIGN](DESIGN.md). Revoir ses effets sur
chaque section lors de son lot. Conserver les trois observations non bloquantes
de 04.3 dans le suivi de [QA](QA.md#validation-de-l01). Reprendre OBS-01 avec
Location en L05, OBS-02 au prochain contrôle de navigation et OBS-03 avec T03.

### L-IA — Interface et accessibilité du chat

**Conversation 05 — L-IA.** Ouverture autorisée par Noureddine après validation
de working-02. Relever le HEAD de reprise et comparer les sources à `68341d1`.
L’implémentation du chat reste à faire. Commencer par confronter les
[défauts de P03](QA.md#p03) au [contrat du chat](QA.md#contrat-du-chat-à-préserver)
et aux [preuves de L01.1](QA.md#l011).

1. Cartographier le lanceur, le panneau fermé, l’accueil, l’historique, la
   saisie, le flux et les erreurs. Vérifier A04, A08 à A10, la fin des messages
   longs, l’alerte d’historique et la reprise après limitation simulée.
2. Avant de coder, proposer et critiquer les deux thèmes, la typographie et
   les wireframes mobile et desktop. La palette validée reste actuellement
   limitée à `.portfolio-intro`. Contrôler tout élargissement de sa portée.
3. Préserver la session, le brouillon et les contrats AI SDK. Rejouer CHAT-01
   à CHAT-06 selon les contextes disponibles, ainsi que L01-R01. Utiliser une
   copie isolée et des données fictives, intercepter le chat avant navigation.
   Consigner les limites de la variante intégrée et du clavier virtuel.

- **Livrer** un lanceur sans recouvrement et des variantes modal et embedded
  lisibles dans les deux thèmes. Traiter l’accueil blanc, la croix, la cible
  `aria-controls`, le focus du panneau fermé, son confinement en modal ouverte
  et sa restitution. Préserver l’état, les échanges et la saisie.
- **Fichiers possibles** — `portfolio-chat.tsx`, primitives `ui/` et, si nécessaire,
  `app/globals.css`. Consulter `app/page.tsx` et les contrats décrits dans QA.
- **Exclure** le CTA du hero, la publication de `app/chat` et toute modification
  serveur, stockage, outils ou quotas. Faire valider les résultats fonctionnels
  et d’accessibilité avant L06. Des tests externes bloqués restent signalés.

### L02 — Ordre de lecture et Selected Work

- **Livrer** l’ordre cible du BRIEF, les quatre mini études de cas et leurs liens.
  Mesurer la position du premier projet. Documenter le choix du premier cas,
  le rôle personnel, les décisions et les preuves autorisées. Isoler le prévu
  du livré pour ReKrute.
- **Fichiers possibles** — `app/page.tsx`, `projects.tsx`, `header.tsx`,
  `footer.tsx` et ressources approuvées dans `public/`.
- **Exclure** les refontes internes des sections déplacées, les démos fictives
  et les changements de comportement du chat.

### L03 — Professional Experience

- **Livrer** un parcours lisible par poste, avec dates, contexte, contributions,
  état des fonctionnalités et liens explicites. Vérifier chaque affirmation modifiée.
- **Fichier possible** — `experience.tsx`.
- **Exclure** les informations non autorisées, captures internes, modifications
  du CV et qualification implicite de travaux en cours comme terminés.

### L04 — Technical Expertise et Certifications

- **Livrer** des domaines concis reliés à des réalisations et une liste de
  justificatifs avec Education. Comparer la longueur mobile à P03.
- **Fichiers possibles** — `skills.tsx`, `certifications.tsx`, `projects.tsx`
  uniquement si une ancre de renvoi est nécessaire.
- **Exclure** nouvelles qualifications sans preuve, jauges de niveau inventées
  et suppression silencieuse de formations ou de liens.

### L05 — Contact et Footer

- **Livrer** les moyens de contact, le CV public et les liens rapides accessibles.
  Diagnostiquer les débordements à 320 et 360 px, contrôler les chaînes longues,
  la localisation et la place du lanceur. Intégrer les accès CV différés si E01
  est résolu, puis rejouer UI-02 et UI-03.
- **Fichiers possibles** — `contact.tsx`, `footer.tsx`, éventuellement `header.tsx`
  et `hero.tsx` pour les seuls accès CV.
- **Exclure** formulaire simulé, service d’envoi, remplacement des PDF, indexation
  et refonte de la modal.

### L06 — Accès facultatif depuis le hero

- **Livrer si retenu** « Try the assistant » ouvrant le chat existant, avec
  continuité de session et retour au bon déclencheur. Tester l’alternance entre
  les accès. Si E07 est négatif, garder le schéma et consigner l’arbitrage.
- **Fichiers possibles** — `hero.tsx`, `portfolio-chat.tsx` et `app/page.tsx`.
- **Exclure** nouvelle route, session parallèle et nouvelle architecture imposée.
  Aucun bouton factice ou inactif en attendant l’accord.

### L-TECH — Qualité technique et CI/CD

- **Livrer** un diagnostic par ticket T01 à T07, les décisions humaines et, sur
  mandat spécifique, des correctifs séparés avec preuves avant/après.
- **Fichiers possibles selon ticket** — `next.config.mjs`, `tsconfig.json`,
  `package.json`, `pnpm-lock.yaml`, `vitest.config.ts`, `tests/`, `.gitignore`,
  `README.md`, `.github/workflows/`.
- **Exclure** changements graphiques, publication de routes locales, migration
  d’hébergement ou retrait d’un workflow sans arbitrage explicite.

### V01 et PUB — Validation générale puis publication

- **V01** — Rejouer le parcours complet et la matrice QA sur le candidat identifié,
  comparer à P03, consigner les décisions et les risques résiduels dans PLAN et QA.
  Aucune modification opportuniste. Réouvrir le lot concerné en cas d’écart.
  Obtenir une validation globale sur le SHA retenu, sans fusion pendant V01.
- **PUB** — Après autorisation distincte, appliquer la procédure Git et Vercel
  approuvée pour `main`. Vérifier le déploiement de production, les parcours
  critiques autorisés et la correspondance de version. Consigner URL, date,
  version précédente et résultat dans QA et PLAN. En cas d’incident, signaler
  et suivre la procédure de retour approuvée. Aucun correctif direct improvisé.

## Backlog technique distinct

Tous les tickets restent ouverts. Le tableau conserve le diagnostic initial
de P02. Les contrôles locaux de P03 ne préjugent pas du résultat de la CI.

| ID | Observation et prochaine décision |
| --- | --- |
| T01 | `typescript.ignoreBuildErrors: true` dans Next malgré TypeScript strict. Obtenir un relevé `tsc` séparé puis décider du rétablissement du contrôle au build. |
| T02 | `lint` lance `eslint .`. Aucune dépendance ESLint directe ni configuration dédiée suivie identifiée. Confirmer la disponibilité avant exécution et décider du traitement. |
| T03 | Onze fichiers de tests suivis sous `tests/lib/` sur GitHub et ses outils, Vitest en environnement Node. Aucun test UI suivi identifié. Évaluer couverture frontend et isolation du test local Pinecone ignoré. |
| T04 | `tsconfig.tsbuildinfo` est suivi. Évaluer la gestion de cet artefact sans le supprimer ni masquer des changements dans un lot visuel. |
| T05 | `app/chat/page.tsx` existe localement, `app/chat` est ignoré. Clarifier son usage et les différences avec un checkout propre. Ne pas le lier depuis le site. |
| T06 | Pages (`nextjs.yml`, Node 20) et Azure (`main_nelfatimi.yml`, Node 24.x) ciblent un push sur `main` ou un lancement manuel. Pages configure Next puis attend `./out`. Aucun export statique explicite dans Next, API dynamique à préserver. Vérifier les journaux autorisés, les artefacts et le rôle de chaque hébergement face à Vercel avant décision. |
| T07 | Le README cite un exemple d’environnement absent des fichiers suivis. Son diagramme montre les deux outils à la suite. Clarifier la préparation sans secret, la mémoire serveur, l’identifiant local et le recours conditionnel aux outils. |

### Suivi P03 des tickets techniques

| Ticket | Constat sur `d613cd3` et suite proposée pour L-TECH |
| --- | --- |
| T01 | RUN-02 réussit avant et après build. RUN-03 saute toujours le typage. Distinguer ce réglage de la configuration exigée au chargement de la route. |
| T02 | RUN-04 bloqué. Arbitrer la mise en place de l’exécutable et de la configuration. |
| T03 | RUN-01 réussit sur les suites suivies avec dépendances simulées. Aucun test UI suivi. Conserver l’isolation du test Pinecone local. Piste de maintenance pour L-TECH sur mandat distinct, créer des tests frontend Playwright permanents et reproductibles avec interception du chat avant navigation. |
| T04 | `tsconfig.tsbuildinfo` intact. Ajouter `next-env.d.ts` au contrôle des artefacts suivis, son import change au build dans la copie. |
| T05 | Aucune route `/chat` dans le build propre. CHAT-06 reste bloqué pour la variante intégrée. Clarifier le contexte de test sans publier la page ignorée. |
| T06 | Build local avec route dynamique et sans export `out`. Succès du déploiement Vercel identifié, accès SSO requis. Journaux Pages et Azure non examinés. Aucun verdict sur ces workflows. |
| T07 | Documenter les prérequis au build sans secrets. L’exemple d’environnement du README est absent. CHAT-03 simulé vérifie le client uniquement. Conserver la distinction entre stockage local, mémoire serveur et outils conditionnels. |

## Backlog éditorial et validations humaines

| ID | Décision ouverte | Lot concerné |
| --- | --- | --- |
| E01 | Choisir la source professionnelle, confirmer le PDF public et traiter séparément tout besoin de synchronisation avec l’index. | L01, L03, L05 |
| E02 | Validé pour le Hero et les métadonnées en Conversation 04. Harmonisation de Contact et Footer et arbitrage des mentions d’opportunités ou de disponibilité encore ouverts. | L01, L05 |
| E03 | Justifier l’ordre et la visibilité des projets. Comparer le portfolio comme preuve directement accessible et ReKrute comme exemple complémentaire après le hero. | L02 |
| E04 | Confirmer rôle, état, droits, liens, visuels et démos de chaque projet, notamment dbt planifié pour ReKrute. | L02 |
| E05 | Confirmer périodes, mention « Current Position » chez VTC France, travaux livrés ou en cours, confidentialité et liens professionnels. | L03 |
| E06 | Vérifier domaines, attestations et organismes. Deux valeurs actuelles « Professional Certification » ne nomment pas un émetteur. | L04 |
| E07 | Décider de promouvoir le chat uniquement après validation fonctionnelle et accessible de L-IA. | L06 |

## Passage à la conversation suivante

À chaque reprise, suivre [AGENTS](../../AGENTS.md). Mettre à jour la ligne du lot,
les tickets arbitrés et le journal ci-dessous. Reporter les mesures uniquement
dans QA avec leur identifiant. Distinguer revue locale, validation humaine et
vérification du déploiement.

| Date | Lot | Travail et référence | Décision ou prochaine action |
| --- | --- | --- | --- |
| 2026-12-15 | P02 | Lecture statique sur `83c9748` et rédaction des cinq documents | Revue humaine attendue. Aucun accord de versionnement ou d’implémentation enregistré. |
| 2026-12-15 | P02 | Revue humaine et révision de la règle de branche, des compositions, de la validation de L01 et des dimensions historiques | Structure, direction A+, responsabilités et méthode retenues. Validation définitive de P02 attendue. P03 reste à ouvrir. |
| 2026-12-16 | P02 | Contrôle local final des cinq documents et des quatre ajustements de la révision 02.1 | Validation humaine définitive de P02 et de la révision 02.1 dans la Conversation 02 « Final Validation, Commit & Push ». Commit et push documentaires autorisés sur `feat/portfolio-redesign`. P03 non commencée. |
| 2026-12-16 | P03 | [Référence technique, visuelle et fonctionnelle](QA.md#p03) sur `d613cd3`. Chat simulé, production non visitée. | Revue humaine du périmètre et des preuves, puis autorisation distincte avant versionnement ou push. L01 non commencé. |
| 2026-12-16 | P03 · clôture | Conversation 03.1 « Baseline Validation, Commit & Push ». Revue humaine du rapport, de PLAN, de QA et des 34 captures. Correction documentaire REF-02 pour A02. | Référence locale et limites validées. Commit et push des deux documents et des 34 PNG autorisés sur `feat/portfolio-redesign`. Prochaine décision E02 avant ouverture explicite de L01. |
| 2026-12-16 | L01 | Conversation 04. [Vérifications et preuves locales](QA.md#l01). Modifications de `app/globals.css`, `app/layout.tsx`, `components/header.tsx` et `components/hero.tsx`. Ajout de `components/assistant-diagram.tsx`. | E02 validée pour L01. Revue graphique attendue, T02 bloqué. Ordre de page, primitives et chat inchangés. |
| 2026-12-16 | L01.1 | Conversation 04.2 après revue 04.1. [L01-R01 et non-régression](QA.md#l011). Seule la signature dans `components/header.tsx` change côté application. | Validation humaine de working-02 et des choix visuels attendue. T02 reste bloqué. Aucun lot suivant ouvert. |
| 2026-12-16 | L01 · validation | Revue indépendante 04.3 puis validation explicite de working-02 par Noureddine. Clôture 04.4, [référence graphique](DESIGN.md) et [contrôles](QA.md#validation-de-l01). | Versionnement et push de L01 autorisés sur la branche de refonte. Contrôler la Preview puis ouvrir L-IA. |
| 2026-12-16 | L01 · clôture | Commit applicatif `68341d1` poussé, SHA distant confirmé. [Preview](QA.md#preview-de-l01) réussie, accès anonyme redirigé vers Vercel SSO. | Rendu distant à reprendre avec accès autorisé et interception préalable. L01 clôturé sur la validation locale. |
| 2026-12-16 | L-IA · ouverture | Conversation 05 ouverte dans le plan à la demande de Noureddine. | Cadrage du chat et critères CHAT-01 à CHAT-06. Aucune modification du chat à cette étape. L06 reste fermé. |
