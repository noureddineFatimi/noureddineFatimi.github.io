# Assurance qualité et registre des vérifications

[PLAN](PLAN.md) suit les lots. Ce fichier définit les contrôles et conserve
les résultats. Comparer au [BRIEF](BRIEF.md) pour les contenus et à
[DESIGN](DESIGN.md) pour les choix visuels. Appliquer [AGENTS](../../AGENTS.md).

## Références et résultats connus

| Repère | Donnée | Portée |
| --- | --- | --- |
| Audit 01 | [Production indiquée](https://noureddine-fatimi-github-io.vercel.app/) | Visite rapportée sur six formats connus. Date exacte, navigateur et SHA du déploiement inspecté à confirmer. Aucun résultat de compilation, lint ou test automatisé rapporté. |
| P02, 15 décembre 2026 | `feat/portfolio-redesign` à `83c974873353ff15e65b344509d027b53317e5af`, suivi local `origin/feat/portfolio-redesign` | Inspection statique seulement. Arbre initial propre. Aucun site visité, appel au chat, test applicatif ni capture. |
| Preview historique de P02 | [Ancien déploiement candidat](https://noureddine-fatimi-github-drlh8vlj6.vercel.app/) | URL non testée en P02. SHA servi non vérifié. Conservée comme repère historique uniquement. |
| P03, 16 décembre 2026 | `feat/portfolio-redesign` à `d613cd3`, [Preview P03](https://noureddine-fatimi-github-e7ei3buq8.vercel.app/), déploiement GitHub `8585013103` | [Référence locale validée](#p03). Preview protégée. Les 34 captures proviennent de l’environnement local isolé. |

La lecture confirme les scripts, les composants et les contrats décrits ci-dessous.
Les SHA-256 des PDF commencent par `F644445C84C3` pour `cv/` et `88B6DB13584B` pour
`public/`. Cela établit une différence binaire. Les différences éditoriales sont
rapportées par l’audit. Aucun contrôle de l’index actif ni arbitrage de contenu.

### Anomalies candidates avant refonte

L’audit 01 rapporte six formats en pixels CSS, 320 × 568, 360 × 740,
390 × 844, 768 × 1024, 1024 × 768 et 1440 × 900. Les observations ci-dessous
proviennent de cet audit. Les indices du dépôt orientent la reproduction.
Aucun résultat navigateur sur la branche en P02. En P03, consigner séparément
les mesures obtenues avec le format, le SHA et le contexte de chaque essai.

| ID | Observation à reproduire | Indice statique et contrôle de suivi |
| --- | --- | --- |
| A01 | Projets vers 4 écrans desktop et 8 mobiles. Compétences très longues sur téléphone. | Skills puis Experience avant Projects. Mesurer via REF-02, WORK-01 et EXPERT-01. |
| A02 | Portrait absent sur mobile et actions parfois sous le premier écran à 320 px. | `hidden lg:flex` sur le portrait. Vérifier UI-02. |
| A03 | Débordement à 320 et 360 px attribué surtout à Contact. | Longues chaînes et liens dans `contact.tsx`. Localiser l’élément fautif avant correction via RESP-01 et CONTACT-01. |
| A04 | Le lanceur recouvre des informations. | Bouton fixe en bas à droite. Balayer la page et le footer avec RESP-01 et CHAT-01. |
| A05 | Absence de h1, nom initialement flou, mouvement réduit incomplet. | `BlurText` rend un paragraphe initialement transparent et flou. La règle globale réduit le défilement doux. Vérifier UI-02 et A11Y-03. |
| A06 | Contraste insuffisant de certains textes. | Plusieurs couleurs avec opacité. Mesurer les combinaisons effectives via A11Y-02 et UI-01. |
| A07 | Menu mobile sans état ARIA complet ni fermeture Échap. Ancres potentiellement cachées. | Bouton avec nom accessible, sans `aria-expanded` ni `aria-controls`. Header sticky, aucun décalage explicite identifié. Vérifier UI-03. |
| A08 | Accueil du chat blanc sur blanc en clair et croix difficile à voir. | Blanc forcé sur surface claire, en-tête utilisant `primary-foreground` sur `background`. Vérifier CHAT-01. |
| A09 | Éléments du chat fermé tabulables et focus sortant de la modal ouverte. | Opacité, événements pointeur et `aria-hidden` changent, contrôles toujours montés. Pas de confinement explicite identifié. Vérifier CHAT-02. |
| A10 | Relation du déclencheur à contrôler. | `aria-controls="portfolio-assistant"` sans ID correspondant trouvé dans le composant. Vérifier le DOM dans CHAT-02. |

## Mode d’emploi du registre

Chaque ID reste stable. Pour chaque exécution ajouter une ligne datée au journal,
en précisant le lot, la version, le contexte, le statut, l’observation et la preuve.
Conserver les échecs après correction et ajouter une nouvelle ligne de reprise.

| Statut | Utilisation |
| --- | --- |
| Non exécuté | Valeur initiale de chaque critère sans résultat consigné pour la version et le contexte concernés |
| Réussi | Attendu observé avec preuve et périmètre explicites |
| Échoué | Écart effectivement constaté, même s’il est antérieur au lot |
| Bloqué | Contrôle impossible, préciser obstacle, autorisation ou condition de reprise |
| Non applicable | Cas hors périmètre justifié, par exemple CTA facultatif écarté par décision humaine |

Qualifier séparément l’écart comme **préexistant** si reproduit sur la référence
comparable, **régression** si apparu ou aggravé après modification, **indéterminé**
si les preuves manquent. En cas de doute rejouer le même scénario sur les deux
versions avec les mêmes paramètres. Un signal de l’audit seul ne tranche pas.
Un contrôle simulé ne prouve pas le comportement d’un service réel.

## Préparer une exécution autorisée

1. Noter date et fuseau, OS, navigateur et version, versions Node et pnpm,
   branche, SHA, diff local, environnement et URL exacte. Associer la Preview
   au commit dans Vercel. Préciser si les fichiers ignorés sont présents.
2. Avant même de charger l’accueil, vérifier le périmètre réseau. Le composant
   [PortfolioChat](../../components/portfolio-chat.tsx) initialise la session puis
   demande l’historique même fermé. Une Preview peut partager Redis, Pinecone,
   quotas et autres ressources avec la production.
3. Préférer pour la QA visuelle un environnement isolé ou une interception
   autorisée **avant navigation** couvrant aussi GET, avec réponses de test
   déterministes. Identifier le mode dans les preuves. Sans isolation ni autorisation
   des appels réels, marquer les contrôles concernés Bloqué.
4. Pour les essais réels, obtenir l’accord sur services, données fictives non
   sensibles, coûts, environnement et volume. Ne jamais saturer le service pour
   produire un 429. Simuler les erreurs avec des réponses contrôlées.
   Ne pas lire de secrets ni conserver de session, en-têtes, conversation privée
   ou log brut dans les preuves.
5. Examiner la découverte des tests avant `pnpm test`. Le fichier local ignoré
   `tests/lib/tools/portfolioRetrieverTool.test.ts` charge une configuration locale
   et peut invoquer le retriever. Préférer un checkout propre du SHA à tester,
   sans cet ajout local, ou un environnement de test autorisé et isolé.
   Ne pas effacer les fichiers locaux. Vérifier aussi la portée du build.

## Référence et contrôles transversaux

| ID | Procédure et attendu |
| --- | --- |
| DOC-01 | Vérifier la présence des cinq Markdown, les liens relatifs, les références QA du PLAN et les distinctions validé, proposé, observé et non vérifié. |
| DOC-02 | Comparer les états Git initial et final. Vérifier les nouveaux fichiers individuellement, l’absence de changement suivi, de mise en index et de fichier supplémentaire dans le périmètre P02. |
| REF-01 | Compléter les métadonnées ci-dessus pour chaque cible. Distinguer précisément référence locale et Preview, consigner tout écart de version. |
| REF-02 | Rejouer A01 à A10. Au sommet, menu et chat repliés, attendre les polices et la stabilisation. Relever position du début de `#projects` en px divisée par la hauteur du viewport, hauteur de `#skills` en px, visibilité des actions, débordements et recouvrements. Conserver aussi l’état initial du nom. |
| REF-03 | Renseigner les résultats techniques, visuels, clavier et chat de P03, preuves et limites comprises. Identifier chaque anomalie comparable avant le premier changement. |
| GIT-01 | Avant et après, relever `git status --short --branch --untracked-files=all` et `git rev-parse HEAD`. Lire `git diff`, `git diff --cached` et les nouveaux fichiers. Exécuter `git diff --check` et `git diff --cached --check`. Contrôler les artefacts suivis, en particulier `tsconfig.tsbuildinfo`. |
| RUN-01 | `pnpm test` dans le contexte approuvé. Relever code de sortie, suites réussies, échecs et exclusions. Une exécution filtrée doit porter son propre périmètre. |
| RUN-02 | `pnpm exec tsc --noEmit --incremental false`. Exiger un code de sortie nul pour déclarer le typage réussi. Noter les diagnostics préexistants. |
| RUN-03 | `pnpm build`. Relever résultat, routes et avertissements. Un succès ne valide pas le typage tant que `typescript.ignoreBuildErrors` est actif. |
| RUN-04 | `pnpm lint` lorsque l’exécutable et sa configuration auront été confirmés opérationnels. Sinon documenter le blocage T02, sans installer de dépendance à la volée. |
| RUN-05 | Examiner la console au chargement puis après navigation, changement de thème et chat. Rechercher erreurs d’hydratation, exceptions, ressources absentes et requêtes imprévues. Isoler les erreurs attendues des scénarios simulés. |
| RESP-01 | Parcourir toutes les sections aux formats ci-dessous. Comparer `scrollWidth` et `clientWidth` du document, identifier les débordements, vérifier textes longs, portrait, ancres et superpositions, sans masquer une erreur par rognage. |
| VIS-01 | Comparer avant/après à taille, thème, zoom, contenu et état identiques. Vérifier rythme, alignements, densité, couleurs, lisibilité, cadrage, cohérence et absence d’effets inutiles. Contrôler aussi les composants non remaniés affectés par les tokens. |
| A11Y-01 | Vérifier titres, repères, langue anglaise et ordre de lecture dans l’arbre accessible. Parcourir par Tab et Maj + Tab, activer par Entrée ou Espace selon le contrôle, fermer par Échap. Focus toujours visible et atteignable, jamais caché par le header ou le lanceur. |
| A11Y-02 | Mesurer le contraste rendu, transparences comprises, dans les deux thèmes. Minimum 4,5:1 en texte courant, 3:1 à partir de 24 px normal ou environ 18,7 px gras. Viser 3:1 pour contours de contrôles essentiels et focus. Ne pas s’appuyer uniquement sur la couleur. |
| A11Y-03 | Activer `prefers-reduced-motion: reduce` avant chargement puis comparer au mode normal. Vérifier nom immédiatement net, navigation, chat, transitions et absence de mouvement non essentiel. |
| A11Y-04 | Zoom navigateur à 200 %, reprendre lecture, navigation, dialogue et téléchargement. Aucun contenu important perdu ou masqué. Mesurer les principales cibles tactiles, objectif de confort 44 × 44 px. Documenter tout écart. |

**Portée par lot** — P02 se limite à DOC-01 et DOC-02. En P03 et V01, relever
toute la matrice applicable. Pour chaque lot de code, appliquer GIT-01 et RUN-01
à RUN-05 selon les conditions ci-dessus. Pour chaque lot visuel, rejouer
RESP-01, VIS-01 et A11Y-01 à A11Y-04 sur les zones touchées et voisines.
Revoir le chat après changement de tokens, de page ou de navigation. Inscrire
les exceptions avec motif. Une anomalie préexistante reste visible au bilan.

### Matrice des écrans et des preuves

La matrice proposée pour P03 conserve les sept formats de référence et ajoute
360 × 740 pour la comparaison avec l’audit 01. Relever séparément les deux
hauteurs à 360 px de large. Tester chaque ligne en px CSS à zoom 100 %, en
clair et sombre. Noter le rapport de pixels et le thème réellement appliqué.
Tester aussi les transitions de largeur.

| Largeur × hauteur | Point d’attention |
| --- | --- |
| 320 × 568 | Nom, métier et bouton projets au premier écran, courriel et CV sans débordement |
| 360 × 740 | Format historique complémentaire de l’audit 01. Comparer le premier écran et le débordement signalé dans Contact. |
| 360 × 800 | Contact, profil LinkedIn, menu, lanceur et clavier virtuel |
| 390 × 844 | Portrait, ordre du hero, longueur des compétences, dernier message |
| 768 × 1024 | Bascule du menu, largeur utile, colonnes, ancres |
| 1024 × 768 | Header, portrait, densité du hero et passage à deux colonnes |
| 1440 × 900 | Premier écran, hauteur jusqu’au premier projet et comparaison de la composition |
| 1920 × 1080 | Largeur maximale, longueur des lignes, distribution des espaces et position du chat |

Prévoir, uniquement lors des phases autorisées, les emplacements relatifs
`captures/P03/<sha>/` et `captures/<lot>/<sha>/` sous `doc/portfolio-redesign/`.
Exemple de nom futur, `390x844-dark-hero-100.png`. Distinguer page entière,
premier écran, menu, focus, chat et états d’erreur. Ne pas capturer de données
sensibles. Aucun dossier de captures créé en P02.

## Contrat du chat à préserver

Sources statiques — [client](../../components/portfolio-chat.tsx),
[route](../../app/api/chat/route.ts), [mémoire et flux](../../lib/agent/utils.ts),
[agent](../../lib/agent/agent.ts). Ces lectures ne valent pas test en fonctionnement.

- Le client réutilise ou crée un identifiant dans `sessionStorage` sous
  `portfolio-chat-session-id`. L’historique conversationnel est côté Redis.
  Ne pas confondre fermeture de la modal, rechargement du même onglet et fin de session.
- `GET /api/chat?sessionId=…` restaure une liste de messages avec `id`, `role`
  et `parts` textuelles. Sans identifiant, la route prévoit 400.
- `POST /api/chat` transmet `{ sessionId, question }`. Le serveur vérifie
  identifiant, type et contenu, notamment chaîne vide ou plus de 1 000 caractères.
  Les protections par IP peuvent retourner 429. Conserver les contrôles existants.
- Réponse en streaming du Vercel AI SDK, rendu Markdown des parties textuelles,
  historique conservé à la fin de la réponse selon la politique serveur.
  La recherche CV et les outils GitHub sont disponibles selon la question.
- L’accueil monte la variante `modal`. La variante `embedded` est définie dans
  le composant. La page locale ignorée `app/chat/page.tsx` est une interface
  distincte et ne constitue pas une preuve de test de cette variante.

### Non-régression et accessibilité de L-IA

| ID | Scénario et résultat attendu |
| --- | --- |
| CHAT-01 | En clair et sombre, ouvrir au clic puis au clavier. Vérifier accueil, croix, champ, boutons et lanceur lisibles sans recouvrement. Fermer par croix, Échap et clic extérieur. Retrouver le défilement de page et le brouillon à la réouverture. |
| CHAT-02 | Fermé, parcourir la page dans les deux sens. Aucun contrôle caché ne reçoit le focus. Vérifier état du bouton et cible unique existante de `aria-controls`. Ouvert, vérifier dialogue nommé, focus initial interne, confinement Tab et Maj + Tab, arrière-plan inactif et restitution au déclencheur exact. |
| CHAT-03 | En environnement autorisé, vérifier GET et restauration dans le même onglet. Envoyer, attendre la fin du flux, fermer, rouvrir puis recharger. Conserver la même session valide et l’historique attendu sans duplication. Ne consigner aucune valeur d’identifiant. |
| CHAT-04 | Vérifier saisie vide ou espaces refusés, limite de 1 000 caractères, Maj + Entrée pour une ligne et Entrée pour envoyer hors composition. Vérifier aussi le bouton, un seul POST conforme, envoi désactivé pendant réponse, flux progressif, fin de flux, Markdown et nouvel envoi disponible. |
| CHAT-05 | Avec réponses contrôlées, couvrir échec d’historique, erreurs 400, 429 et erreur réseau. Vérifier messages accessibles et distincts, question encore possible si historique indisponible, limitation respectée sans boucle de relance. Ne jamais provoquer une saturation. |
| CHAT-06 | Vérifier les deux variantes dans un contexte autorisé. En intégré, conserver le flux de lecture sans piège modal. Tester messages longs, clavier virtuel et annonces sans répétition excessive. Si aucun rendu intégré testable, noter Bloqué pour ce contexte. |

## Acceptation propre à chaque lot

Les critères CHAT de la section précédente font partie de cette grille.
Un critère n’est réussi qu’après observation de son attendu. Conserver les
décisions éditoriales et accords humains dans [PLAN](PLAN.md).

| ID | Lot | Résultat attendu |
| --- | --- | --- |
| UI-01 | L01 | Tokens existants cohérents dans les deux thèmes, famille et palette soumises à revue avec mesures, aucune nouvelle perte de lisibilité. |
| UI-02 | L01 | Un h1 avec le nom, métier lisible immédiatement, portrait discret sur mobile et desktop, action vers `#projects` entièrement visible à 320 × 568 et aux autres formats à zoom normal. |
| UI-03 | L01 | Signature et six ancres utilisables par clic, clavier et URL directe. Menu nommé avec état et relation valides, Échap, restitution du focus et cible visible sous le header. Nouveaux liens CV seulement après accord E01. |
| UI-04 | L01 | Schéma compréhensible sans image, outils conditionnels, accès aux profils et au contact, aucune conversation fictive ni nouveau déclencheur avant L06. |
| WORK-01 | L02 | Ordre du BRIEF dans le DOM et à l’écran. Projets immédiatement après le hero, progression mesurée contre REF-02. Ancres et liens rapides conservés. |
| WORK-02 | L02 | Quatre cas, ordre et importance justifiés et approuvés. Besoin, rôle et décisions étayés, liens exacts, droits vérifiés. Statut de dbt explicite sans confusion avec celui de ReKrute. |
| EXP-01 | L03 | Cinq expériences préservées, dates et rôles confirmés, contributions personnelles identifiables, liens distincts et aucune information confidentielle. |
| EXPERT-01 | L04 | Compétences regroupées avec exemples vérifiables. Comparer la hauteur mobile à REF-02 et expliquer tout allongement ou retrait de contenu. |
| CERT-01 | L04 | Trois titres et liens de justificatifs préservés, organismes vérifiés, deux étapes Education lisibles même à 320 px. |
| CONTACT-01 | L05 | Aucune largeur excédentaire à 320 et 360 px. Vérifier courriel, LinkedIn, localisation, domaines et cible PDF publique. Tester le téléchargement autorisé et les nouveaux accès validés. Aucun envoi simulé. |
| FOOT-01 | L05 | Identité, année, liens rapides, réseaux et courriel disponibles sans recouvrement, notamment en fin de page. |
| ENTRY-01 | L06 | Vérifier accord E07 et validation L-IA avant ajout. Alterner les deux déclencheurs, retrouver la même conversation et le bon focus sans second panneau ni requête doublée. |
| TECH-01 | L-TECH | Chaque ticket retenu a un diagnostic reproductible, une décision et des contrôles avant/après si corrigé. Aucun changement visuel ou de service implicite. |
| TECH-02 | L-TECH | Rôle des workflows, artefacts, résultats réellement observés et compatibilité avec la route dynamique documentés. Distinguer échecs observés et causes supposées. |
| FINAL-01 | V01 | Refaire la matrice sur le candidat et vérifier la Preview du bon SHA. Parcourir accueil, projet, code, expérience, compétences, justificatif, CV, contact et chat, au clavier et sur mobile. |
| FINAL-02 | V01 | Comparer à P03, recenser tout échec ou blocage, résoudre les régressions critiques et obtenir l’arbitrage des écarts restants puis l’accord humain global sur la version. |
| PUB-01 | PUB | Après fusion et publication autorisées, vérifier version et URL servies, liens, téléchargement, thèmes et parcours critiques autorisés. Enregistrer date, résultat, incidents et référence précédente. |

## Journal

Sans ligne de résultat, le statut est **Non exécuté**. La validation de P02
porte uniquement sur la documentation. À la clôture de P02, les contrôles
applicatifs, mesures visuelles et tests des services restaient non exécutés.

| Date et contexte | Lot et version | ID | Statut | Observation, qualification et preuve |
| --- | --- | --- | --- | --- |
| 2026-12-15, lecture locale | P02, `83c9748` | DOC-01 | Réussi | Cinq documents relus, 43 liens relatifs résolus, 40 critères uniques couverts par le plan, intervalles inclus. Liens externes non visités. |
| 2026-12-15, lecture locale | P02, `83c9748` | DOC-02 | Réussi | Arbre initial propre. Seuls les cinq Markdown attendus apparaissent en `??`. Aucun diff suivi ou indexé, HEAD inchangé. |
| 2026-12-15, révision documentaire | P02, `83c9748` | DOC-01 | Réussi | 43 liens locaux vérifiés. Les 40 critères restent couverts par PLAN. Identifiants et dépendances conservés. Six formats historiques distingués des huit formats proposés pour P03. |
| 2026-12-15, révision documentaire | P02, `83c9748` | DOC-02 | Réussi | Comparaison avant et après revue des cinq fichiers non suivis. Seuls AGENTS, DESIGN, PLAN et QA ont changé. Empreinte SHA-256 de BRIEF et état Git inchangés. |
| 2026-12-16, contrôle local final | P02 et révision 02.1, base `83c9748` | DOC-01 | Réussi | Validation humaine définitive des cinq documents. Quatre ajustements vérifiés, 43 liens relatifs résolus, 40 critères uniques référencés dans PLAN. Les 10 anomalies, 7 décisions éditoriales et 7 tickets techniques sont conservés. |
| 2026-12-16, état initial avant indexation | P02 et révision 02.1, base `83c9748` | DOC-02 | Réussi | Branche `feat/portfolio-redesign`, suivi distant et destinations de lecture et d’écriture d’origin conformes. Cinq Markdown non suivis, index vide et aucun changement fonctionnel. P03 non commencée. |
| 2026-12-16, dépôt et métadonnées | P03, `d613cd3` | REF-01 | Réussi | SHA local, distant et déploiement concordants. [Cibles et protocole](#p03). |
| 2026-12-16, Preview | P03, `d613cd3` | REF-01 · rendu | Bloqué | Redirection vers l’authentification Vercel. Aucune preuve de fonctionnement sur cette cible. |
| 2026-12-16, Chromium local | P03, `d613cd3` | REF-02 | Réussi | 16 configurations, état initial du nom, mesures et reproduction A01 à A10. |
| 2026-12-16, synthèse | P03, `d613cd3` | REF-03 | Réussi | Résultats, limites et preuves classés ci-dessous. Acceptation humaine en attente. |
| 2026-12-16, archive | P03, `d613cd3` | RUN-01 | Réussi | 11 fichiers suivis, 74 tests réussis. |
| 2026-12-16, archive | P03, `d613cd3` | RUN-02 | Réussi | Zéro diagnostic avant et après génération des types Next. |
| 2026-12-16, sans configuration applicative | P03, `d613cd3` | RUN-03 | Échoué | Collecte de `/api/chat` interrompue, variable Redis manquante. |
| 2026-12-16, paramètres fictifs | P03, `d613cd3` | RUN-03 | Réussi | Build local uniquement, typage ignoré par Next. |
| 2026-12-16, archive | P03, `d613cd3` | RUN-04 | Bloqué | T02, exécutable et configuration absents. |
| 2026-12-16, Chromium local | P03, `d613cd3` | RUN-05 | Réussi | Aucun incident inattendu dans le périmètre intercepté. Erreurs provoquées isolées. |
| 2026-12-16, Chromium local | P03, `d613cd3` | RESP-01 | Échoué | A03 et A04 préexistantes. |
| 2026-12-16, Chromium local | P03, `d613cd3` | VIS-01 | Non applicable | Revue de l’existant réalisée. La comparaison avant/après attend une autre version. |
| 2026-12-16, Chromium local | P03, `d613cd3` | A11Y-01 à A11Y-04 | Échoué | Écarts sur chacun des quatre contrôles. Détail par ID ci-dessous. |
| 2026-12-16, modal locale | P03, `d613cd3` | CHAT-01 et CHAT-02 | Échoué | A04, A08 à A10. |
| 2026-12-16, transport simulé | P03, `d613cd3` | CHAT-03 et CHAT-04 | Réussi | Continuité côté client, saisie et flux fictif. |
| 2026-12-16, transport simulé | P03, `d613cd3` | CHAT-05 | Échoué | Alerte d’historique presque entièrement hors champ. |
| 2026-12-16, modal locale | P03, `d613cd3` | CHAT-06 · message long | Échoué | Fin du message hors champ à la restauration. |
| 2026-12-16, autres contextes | P03, `d613cd3` | CHAT-06 · intégré et clavier virtuel | Bloqué | Aucune variante intégrée montée ni clavier mobile réel. |
| 2026-12-16, services | P03, `d613cd3` | CHAT-03 à CHAT-05 · intégration réelle | Bloqué | Appels interdits pour P03. |
| 2026-12-16, dépôt | P03, `d613cd3` | GIT-01 | Réussi | Deux Markdown modifiés et 34 PNG non suivis. Index vide, HEAD et artefacts suivis préservés. |
| 2026-12-16, revue humaine 03.1 | P03, `d613cd3` | REF-01 à REF-03 | Réussi | Référence locale validée avec ses limites. Relecture des relevés A02 et correction de REF-02. Résultats des autres contrôles inchangés. |

## P03

**Référence locale validée et P03 clôturée le 16 décembre 2026.**
En Conversation 03.1 « Baseline Validation, Commit & Push », la revue humaine
du rapport, des deux documents et des 34 captures a confirmé l’utilité de la
référence technique, fonctionnelle et visuelle. Les limites acceptées couvrent
la Preview protégée, ESLint indisponible, la configuration nécessaire au build
et ses paramètres fictifs, le transport simulé du chat et l’absence de tests
des services réels, de la variante `embedded` et d’un appareil mobile physique.
Les contrôles échoués ou bloqués gardent leur statut et les défauts restent ouverts.

Le dossier [`d613cd3`](captures/P03/d613cd3/) désigne la version de l’application
observée en local isolé. Le commit documentaire ultérieur enregistre les preuves.

Les heures du relevé sont en UTC, de 00 h 16 à 00 h 31 pour les observations
techniques et navigateur. Horloge Windows `Morocco Standard Time` affichant
+00:00 dans PowerShell et Python. Node indique `Africa/Casablanca` à +01:00
(01 h 24 dans Vitest). Ne pas confondre les deux affichages.

### REF-01 · Version et isolation

| Cible | Vérification et portée |
| --- | --- |
| Dépôt local | `feat/portfolio-redesign`, `d613cd374ab8df495978af864c4b27bbfb5b6f8f`. Arbre et index initialement propres. `git rev-parse HEAD`, suivi local `origin/feat/portfolio-redesign` et `git ls-remote` sur la branche publique concordent. |
| Copie temporaire | `git archive` du SHA puis extraction hors dépôt, 80 fichiers suivis. Copie des dépendances existantes avec jonctions pnpm recréées, sans installation. Aucun fichier d’environnement, cache Next initial, `app/chat/page.tsx` ou test local du retriever. Originaux ignorés laissés en place. |
| [Preview](https://noureddine-fatimi-github-e7ei3buq8.vercel.app/) | [Déploiement GitHub 8585013103](https://api.github.com/repos/noureddineFatimi/noureddineFatimi.github.io/deployments/8585013103) au SHA ci-dessus. [Statut](https://api.github.com/repos/noureddineFatimi/noureddineFatimi.github.io/deployments/8585013103/statuses) `success`, même hôte. GET anonyme de la racine avec `curl.exe` sans JavaScript, HTTP 302 vers `vercel.com/sso-api`, redirection non suivie. Association établie par les métadonnées, application servie non inspectée. |
| Production | Non visitée. Les résultats de l’audit 01 restent historiques. |

- Windows 10.0.19045, Node 24.14.0, pnpm 10.34.5, Next 16.2.6 Turbopack,
  React et React DOM 19.2.4, TypeScript 5.7.3, Vitest 4.1.11, Tailwind 4.3.3,
  Motion 13.1.0, `ai` 7.0.93 et `@ai-sdk/react` 4.0.96.
- Python 3.14.3, Playwright 1.62.0 hors projet, Chromium 151.0.7922.34
  sans interface graphique, Pillow 12.3.0 pour contrôler les fichiers.
  Edge 159.0.4402.55 installé, caches Firefox et WebKit repérés, non lancés.
- Avant exécution, inspection des scripts, des imports, des mocks et de la
  découverte Vitest Node. Les tests des outils simulent Redis et le réseau ou
  leurs adaptateurs. L’agent est créé à la demande. Des imports serveur
  exigent déjà une configuration pendant le build. Processus lancés avec
  variables système sélectionnées, pnpm hors ligne et télémétrie Next désactivée.
- Servir en boucle locale `.next/server/app/index.html` pour `/`,
  `.next/static/` pour `/_next/static/` et les fichiers publics nécessaires.
  Origine `http://127.0.0.1:18304/` pour la matrice stabilisée, port 18303 pour
  l’état initial et les parcours, 18304 aussi pour le zoom et les contrastes.
  HTML prérendu et hydratation réelle du client. Aucun serveur Next ou handler
  applicatif actif. Routage dynamique et en-têtes Vercel hors mesure.
- Contexte vierge par scénario, service workers du site bloqués. Avant chaque
  première navigation, interception Playwright de toutes les requêtes.
  GET `/api/chat` renvoie `[]` sauf scénario dédié. POST intercepté ou redirigé
  vers un flux local fictif. Script Analytics neutralisé. Seules la page et
  les ressources locales prévues sont autorisées, le reste est refusé.
  Aucun identifiant, historique réel ou en-tête de session dans les preuves.

### RUN-01 à RUN-05 · Exécutions séparées

Commandes lancées avec `pnpm.cmd` sous Windows. Les durées incluent le démarrage du processus.

| Contrôle et commande | Sortie | Résultat détaillé |
| --- | --- | --- |
| RUN-01 · `pnpm test` | 0 | 7,98 s Vitest, 14,71 s au total. 11/11 fichiers, 74 réussis, 0 échoué, 0 ignoré. Dont 4 fichiers d’intégration simulée, 12 tests. Sorties stderr des cas négatifs attendues. Aucun filtre sur les fichiers suivis. |
| RUN-02 · `pnpm exec tsc --noEmit --incremental false` | 0 puis 0 | 18,24 s avant build et 17,77 s après le second build. Aucun diagnostic, fichier en erreur ou catégorie à signaler. |
| RUN-03 · `pnpm build` sans variables applicatives | 1 | 27,88 s. Avertissement de cache absent. Compilation réussie en 16,2 s puis échec de collecte de `/api/chat`. `UPSTASH_REDIS_REST_URL` requise à l’import de `lib/redis.ts`. Échec de configuration dans la copie vierge. |
| RUN-03 · `pnpm build` avec paramètres fictifs | 0 | 24,14 s. Compilation en 13 s, 4/4 pages générées selon Next. Table des routes statiques `/` et `/_not-found`, dynamique `/api/chat`. Aucun autre avertissement relevé. Pas de `/chat` ni de répertoire `out`. |
| RUN-04 · `pnpm lint` | — | Non lancé. Script `eslint .`, aucune commande ESLint trouvée dans le PATH ou `node_modules/.bin`, aucune dépendance directe ni configuration dédiée suivie. T02. |
| RUN-05 · console et réseau | — | Chargement des 16 cas, redimensionnement, bascule clair vers sombre, navigation et modal. Aucun avertissement inattendu, erreur d’hydratation, exception, ressource manquante ou requête imprévue observés. Un GET fictif par montage dans la matrice. Les seuls échecs réseau provoqués sont détaillés sous CHAT-05. |

Le test ignoré `tests/lib/tools/portfolioRetrieverTool.test.ts` charge
`.env.local` et peut appeler le retriever Pinecone. Exclu par construction,
il ne compte pas parmi les tests ignorés de Vitest. Les onze suites ne
couvrent pas l’interface.

Pour reproduire le second build, définir uniquement dans le processus enfant
un fournisseur `EMBEDDING_MODEL_PROVIDER` de type `OPENROUTER`, des URL
`OR_EMBEDDING_BASE_URL` et `UPSTASH_REDIS_REST_URL` sur la boucle locale HTTPS
au port 1, des valeurs factices non vides pour `OR_EMBEDDING_MODEL`,
`OR_EMBEDDING_API_KEY`, `UPSTASH_REDIS_REST_TOKEN` et `REPOS_CACHE_KEY_GITHUB`.
Aucune connexion à ces services. Next signale dans les deux cas qu’il saute
la validation des types (T01). Seul `next-env.d.ts` change parmi les fichiers
suivis de la copie, de `.next/dev/types/routes.d.ts` vers `.next/types/routes.d.ts`.
`.next/` est généré dans cette copie. `tsconfig.tsbuildinfo` reste intact (T04).

### REF-02 · Matrice locale et captures

Chaque lien correspond à une mesure indépendante du premier écran. Les colonnes
communes sont identiques entre les deux thèmes. Chromium, locale `en-US`,
zoom 100 %, DPR 1, dimensions CSS, sans émulation tactile. Préférence système
émulée avant navigation, `color-scheme` calculé et fond vérifiés (sRGB
`#faf8f8` et `#090506`). Menu et chat fermés, défilement nul, images décodées,
`document.fonts.ready`, puis opacité 1 et flou nul sur les trois mots et
350 ms supplémentaires. Segoe UI Bold vérifiée sur le titre Projects.

Utiliser `document.documentElement` pour les trois dimensions du document.
Mesurer le haut des boîtes de `#projects` et de son h2 via
`getBoundingClientRect().top`. Diviser le premier nombre par la hauteur CSS,
sans soustraire le header. Skills est la hauteur de `#skills`.
Les deux dernières positions du Hero sont les bords inférieurs arrondis de
« Get in Touch » puis « View My Work ». Nom et métier entièrement visibles
après stabilisation dans les 16 cas. Portrait affiché à partir de 1024 px.

| Format | Clair | Sombre | Hauteur doc. | scrollWidth / clientWidth | Excès | Projects / h2 (px) | Écrans | Skills (px) | Bas des actions (px) | Texte sous le lanceur |
| --- | --- | --- | ---: | --- | ---: | --- | ---: | ---: | --- | --- |
| 320 × 568 | [Clair](captures/P03/d613cd3/320x568-light-hero.png) | [Sombre](captures/P03/d613cd3/320x568-dark-hero.png) | 14 126 | 358 / 320 | 38 | 7 028,5 / 7 124,5 | 12,37 | 2 288 | 727 / 793, hors écran | Dès le Hero et en défilant |
| 360 × 740 | [Clair](captures/P03/d613cd3/360x740-light-hero.png) | [Sombre](captures/P03/d613cd3/360x740-dark-hero.png) | 13 362 | 360 / 360 | 0 | 6 721,25 / 6 817,25 | 9,08 | 2 220 | 670 / 736 | En défilant |
| 360 × 800 | [Clair](captures/P03/d613cd3/360x800-light-hero.png) | [Sombre](captures/P03/d613cd3/360x800-dark-hero.png) | 13 362 | 360 / 360 | 0 | 6 721,25 / 6 817,25 | 8,40 | 2 220 | 670 / 736 | En défilant |
| 390 × 844 | [Clair](captures/P03/d613cd3/390x844-light-hero.png) | [Sombre](captures/P03/d613cd3/390x844-dark-hero.png) | 12 619 | 390 / 390 | 0 | 6 373,25 / 6 469,25 | 7,55 | 2 220 | 643 / 643 | En défilant et en fin de page |
| 768 × 1024 | [Clair](captures/P03/d613cd3/768x1024-light-hero.png) | [Sombre](captures/P03/d613cd3/768x1024-dark-hero.png) | 8 904 | 768 / 768 | 0 | 4 452,25 / 4 512,25 | 4,35 | 1 210 | 510 / 510 | En défilant |
| 1024 × 768 | [Clair](captures/P03/d613cd3/1024x768-light-hero.png) | [Sombre](captures/P03/d613cd3/1024x768-dark-hero.png) | 6 867 | 1024 / 1024 | 0 | 3 542,25 / 3 602,25 | 4,61 | 904 | 599 / 599 | En défilant |
| 1440 × 900 | [Clair](captures/P03/d613cd3/1440x900-light-hero.png) | [Sombre](captures/P03/d613cd3/1440x900-dark-hero.png) | 6 737 | 1 440 / 1 440 | 0 | 3 467,5 / 3 527,5 | 3,85 | 904 | 570 / 570 | Aucun détecté |
| 1920 × 1080 | [Clair](captures/P03/d613cd3/1920x1080-light-hero.png) | [Sombre](captures/P03/d613cd3/1920x1080-dark-hero.png) | 6 737 | 1 920 / 1 920 | 0 | 3 467,5 / 3 527,5 | 3,21 | 904 | 570 / 570 | Aucun détecté |

**RESP-01 et VIS-01.** Balayage vertical par pas de 40 px jusqu’au footer,
intersection des rectangles des fragments de texte avec l’intérieur du lanceur
fixe (64 × 64, retrait de 20 px à droite et en bas). Les intersections signalent
un risque local, les captures confirment les cas du Hero et du footer. Le
balayage ne garantit pas chaque position intermédiaire. À largeur variable,
le document mesure 358 px à 357 px et retrouve la largeur disponible à 358 px.
Menu compact à 767, navigation déployée à 768. Portrait absent à 1023,
image de 288 × 288 à 1024. Contrôles aussi à 319, 359, 375, 639, 640, 769 et 1025 px.

Revue visuelle des pages entières en [390 clair](captures/P03/d613cd3/390x844-light-full.png),
[390 sombre](captures/P03/d613cd3/390x844-dark-full.png),
[1440 clair](captures/P03/d613cd3/1440x900-light-full.png) et
[1440 sombre](captures/P03/d613cd3/1440x900-dark-full.png).
Les six groupes de compétences s’empilent sur téléphone. La chronologie
précède les quatre projets et allonge encore la lecture. Au large, le portrait
occupe la colonne droite, le texte et les actions restent alignés à gauche.
À 1920, les marges augmentent sans réduire la hauteur du document par rapport
à 1440. Sur téléphone, les deux boutons s’empilent à 360 et tiennent côte à
côte à 390. Le bouton de contact précède toujours les projets.

### A01 à A10 · Reproduction et impact

Les observations de départ figurent dans le tableau historique. Tous les
écarts effectivement observés ci-dessous sont **préexistants sur cette référence**.
Les qualifications de reproduction sont indépendantes des statuts du journal.

| ID et qualification | Scénario local, preuve et portée du constat initial | Indice dans le dépôt, impact et lot |
| --- | --- | --- |
| A01 · Reproduite | Mesurer au sommet dans les deux thèmes. Les ordres de grandeur de 4 et 8 écrans se retrouvent à 1440 et 390. À 320, Projects atteint 12,37 écrans dont 4,03 pour Skills seul. | `app/page.tsx` place Skills et Experience avant Projects. Accès tardif aux preuves. L02 et L04. |
| A02 · Reproduite | Vérifier le portrait et les deux actions. À 320, premier bouton de y=679 à 727, second de 743 à 793. À 360 × 740, il reste 4 px après le second. Portrait absent jusqu’à 1023 inclus. | `hero.tsx`, `hidden lg:flex` et retour à la ligne des actions. Aucune action directe au premier écran à 320. L01. |
| A03 · Partiellement reproduite | Descendre au [courriel à 320](captures/P03/d613cd3/320x568-light-contact.png) et [à 360](captures/P03/d613cd3/360x740-light-contact.png). Le texte va de x=80 à 358,27. Le lien finit à 304 puis 344. Excès document de 38 px à 320 uniquement. LinkedIn finit à 315,77 puis 337,27. | `contact.tsx`, chaîne longue à côté de l’icône. Fin du courriel coupée à 320, marge consommée aux deux hauteurs de 360. L05. |
| A04 · Reproduite | Balayer les sections. Le bouton couvre trois lignes du résumé à 320 et [la fin du copyright](captures/P03/d613cd3/390x844-light-footer.png) à 390, même à la butée basse. | `portfolio-chat.tsx`, bouton fixe superposé. Perte de lecture, notamment sans défilement supplémentaire possible. L-IA avec L05. |
| A05 · Reproduite | Inspecter le DOM et les premières images à 390, avec et sans réduction. Aucun h1. [Nom en cours d’apparition](captures/P03/d613cd3/390x844-light-initial.png). Voir A11Y-03. | `hero.tsx` et `ui/blurMotion.tsx`, paragraphe animé. Identité différée, repère de titre manquant. L01. |
| A06 · Reproduite | Mesurer à 390 dans les deux thèmes. L’accent clair tombe à 2,68:1, y compris dans Certifications. Le résumé reste au-dessus de 4,5:1. | `app/globals.css`, `hero.tsx` et `certifications.tsx`. Risque de lecture ciblé. L01 puis lots des sections et L-IA. |
| A07 · Partiellement reproduite | À 390, ouvrir le [menu](captures/P03/d613cd3/390x844-dark-menu.png) au clavier et presser Échap. État et relation ARIA absents, menu toujours ouvert. [Ancre mobile](captures/P03/d613cd3/390x844-dark-projects-anchor.png) dégagée. [Ancre desktop](captures/P03/d613cd3/1440x900-light-projects-anchor.png) très proche du header, sans perte de lettres démontrée. | `header.tsx`, état React local, en-tête sticky. État non exposé, fermeture au clavier limitée, faible marge au large. L01. |
| A08 · Reproduite | Ouvrir avec historique vide à 390. Accueil [clair](captures/P03/d613cd3/390x844-light-chat.png) invisible, [sombre](captures/P03/d613cd3/390x844-dark-chat.png) lisible. Croix indiscernable dans les deux. | `portfolio-chat.tsx` force le blanc et hérite de `primary-foreground` sur `background`. L’ouverture semble vide et la sortie est difficile à repérer. L-IA. |
| A09 · Reproduite | Tab et Maj + Tab à 320, 390 et 1440. Fermé, la croix et le champ prennent le focus. Ouvert à 390, le focus rejoint le footer et peut rester invisible après fermeture. | Panneau monté avec opacité nulle, `aria-hidden` et pointeur neutralisé. Pas de confinement. Parcours perdu. L-IA. |
| A10 · Reproduite | À 390, interroger `#portfolio-assistant` fermé puis ouvert. Zéro cible dans les deux cas malgré `aria-expanded` mis à jour. | `aria-controls` du lanceur sans ID associé dans `portfolio-chat.tsx`. Relation inexploitable par les aides techniques. L-IA. |

### Accessibilité de la référence

Parcours automatisés Playwright, arbre d’accessibilité Chromium, mesures DOM
et inspection visuelle des captures. Aucune certification WCAG, aucun test
humain au lecteur d’écran. Les mesures de position ne garantissent pas la
visibilité de chaque glyphe ou de chaque état intermédiaire.

**A11Y-01 — Échoué.** Langue `en`, repères main et navigation. Header et
Footer inclus dans main, sans repères banner et contentinfo distincts dans
l’arbre relevé. Ordre DOM conforme à la page actuelle, du Hero à Skills,
Experience, Projects, Certifications avec Education, Contact puis Footer.
Zéro h1, cinq h2, 22 h3 et deux h4. Dix liens intitulés « Code » sans
`aria-label` distinct relevés dans Experience et Projects.

- [Focus de navigation](captures/P03/d613cd3/1440x900-light-focus-nav.png)
  et [focus du lanceur](captures/P03/d613cd3/390x844-light-focus-launcher.png)
  visibles. Avec défilement réduit, Tab depuis le début atteint les contrôles
  invisibles aux rangs 32 et 33 sur 320 et 390, 37 et 38 sur 1440. Puis vient
  le lanceur. Maj + Tab depuis celui-ci retrouve le champ puis la croix.
- À 390 × 844, signature puis « Toggle menu ». Espace ouvre, Tab mène à
  About, Échap ne referme pas, Maj + Tab revient au bouton. Entrée sur
  Projects replie le menu, focus actif sur body. Six liens absents quand le
  menu compact est fermé. Aucun `aria-expanded` ou `aria-controls` sur le bouton.
- À 1440 × 900, clic sur chacune des six ancres. Le premier bloc de texte
  commence entre y=59,5 et 60 pour un header de 67 px. En accès direct à
  `/#projects`, h2 à y=59,5 au large, 96,25 à 390 et 95,5 à 320 pour un
  header mobile de 69 px. La boîte du titre empiète au large de 7,5 px.

**A11Y-02 — Échoué.** Échantillon à 390 × 844. Couleurs calculées par
Chromium, fonds successifs et transparences composités sur canvas sRGB,
luminance relative puis rapport (Lmax + 0,05) / (Lmin + 0,05). Fonds vérifiés
sur PNG. Ratios arrondis, hors anticrénelage et états de survol.

| Paire | Clair | Sombre | Lecture |
| --- | ---: | ---: | --- |
| Salutation 24 px, organisme 14 px et libellé du chat 10,4 px sur fond de page | 2,68 | 8,35 | Clair sous 3 et 4,5 |
| Métier 20 px / résumé 18 px | 7,45 / 5,17 | 8,58 / 6,46 | Au-dessus de 4,5 |
| Contact du Hero sur primaire | 7,27 | 5,89 | Au-dessus de 4,5 |
| Icône blanche du lanceur sur primaire | 7,72 | 3,44 | Au-dessus de 3. Même paire insuffisante pour le petit texte blanc des questions en sombre |
| Accueil 32 px sur carte | 1,00 | 18,85 | Blanc sur blanc en clair |
| Croix sur fond de l’en-tête du chat | ≈ 1,00 | 1,00 | Sous 3 dans les deux thèmes |
| Indication de saisie / aide sous le champ | 4,63 / 4,90 | 6,96 / 6,47 | Au-dessus de 4,5 |
| Bord du champ au repos sur fond intérieur | 1,20 | 1,44 | Sous la cible de 3 |
| Icône d’envoi sur orange à pleine opacité | 6,96 | 2,45 | Sous 3 en sombre |

Exemple de focus en clair à y=790. Anneau du lanceur sur deux pixels
(x=304 et 305), contraste 5,45:1 côté bouton, 1,09:1 côté ombre extérieure.
L’échantillon ne couvre pas tous les contours natifs.

**A11Y-03 — Échoué.** Échantillonnage dès la première image où les mots
sont présents. Opacité 0, flou 10 px et translation verticale −50 px dans
la matrice. À 390 clair avec `reduce` actif avant chargement, même départ.
À +668 ms sur cette exécution, premier mot encore à 0,075 et flou de 9,25 px.
Le défilement devient `auto`. La transition du lanceur et celle du calque
persistent à 150 ms. Les temps absolus dépendent de l’hydratation.

**A11Y-04 — Échoué.** Zoom réel par `chrome.tabs.setZoom` dans un profil
Chromium temporaire, confirmé par `getZoom` et CDP. [Capture à 200 %](captures/P03/d613cd3/709x401-light-zoom200-hero.png).
Surface 1418 × 802 à DPR 1 devenue 709 × 401 CSS à DPR 2 en clair, largeur
du document 709. Menu, Contact, téléchargement local et saisie dans la modal
accessibles, Échap referme le chat. PDF téléchargé identique par SHA-256 au
fichier public de la copie. Titre Contact à y=59,75 sous le header de 69 px.
Contrastes et restitution du focus non remesurés à ce zoom.

À 390, lanceur 64 × 64 et actions du Hero hautes de 50 px. Sous l’objectif
de confort 44 × 44, menu 36 × 36, profils du Hero 24 × 24, icônes du footer
36 × 36, croix 28 × 28, champ 274 × 36 et envoi 36 × 36. Cet objectif projet
ne constitue pas à lui seul un verdict réglementaire.

### CHAT-01 à CHAT-06 · Interface réelle et transport fictif

- **CHAT-01 — Échoué.** À 390 dans les deux thèmes, clic et Entrée ouvrent,
  croix, Échap et clic extérieur referment. Verrou de défilement libéré,
  défilement de 350 px vérifié et brouillon conservé. A04 et A08 subsistent.
  Panneau de 288 × 536 à 320, 358 × 812 à 390 et environ 1210 × 828 à 1440.
- **CHAT-02 — Échoué.** Région nommée « Portfolio assistant », aucun dialogue
  modal déclaré. Le focus reste sur le lanceur à l’ouverture. Depuis celui-ci
  sans brouillon, trois Maj + Tab mènent au champ, à la croix puis à un lien
  du footer. Avec brouillon, Tab depuis Envoyer retourne au lanceur hors panneau.
  [Champ au focus](captures/P03/d613cd3/390x844-dark-focus-chat.png).
  Échap depuis le champ ou clic sur la croix laissent le focus sur le contrôle
  désormais caché. Clic extérieur le renvoie au body. A09 et A10 confirmées.
- **CHAT-03 — Réussi en simulation.** À 390 sombre, GET vide au montage.
  Une réponse après envoi, toujours présente après fermeture et réouverture.
  Rechargement du même onglet avec GET renvoyant deux messages prédéfinis
  (rôles user et assistant, parties texte). Deux messages rendus dont une seule
  réponse. Même identifiant vérifié en mémoire entre GET et POST, sans le
  consigner. La persistance serveur n’a pas été exercée.
- **CHAT-04 — Réussi en simulation.** Vide et espaces refusés, 1 001 caractères
  saisis ramenés à 1 000. Maj + Entrée insère une ligne. Événement Enter
  synthétique en composition sans envoi. Entrée envoie une question de sept
  caractères sur deux lignes, bouton testé ensuite avec cinq caractères.
  Un POST par action, clés `sessionId` et `question` uniquement. Flux local
  `text/event-stream` au format UI Message Stream v1 du SDK. Événements
  `start`, `text-start`, deux `text-delta` séparés d’une seconde, `text-end`,
  `finish`, `[DONE]`. À environ 400 ms, « QA » en gras et saisie/envoi
  désactivés. Puis « QA complete. », champ vide réactivé et nouvel envoi possible.
- **CHAT-05 — Échoué en simulation.** À 360 × 800 sombre, GET 503 produit
  une alerte dont seuls les 4 premiers pixels de la boîte de 40 px se trouvent
  dans la zone visible. Envoi encore possible et réponse fictive rendue.
  POST 400, [429 simulé](captures/P03/d613cd3/360x800-dark-mock-429.png) et rupture
  réseau `ERR_CONNECTION_FAILED` produisent trois textes distincts avec
  `role=alert`. Champ disponible après 400 ou rupture, bloqué après 429
  y compris après réouverture. Une tentative par cas, sans relance automatique
  observée. Délai de reprise non vérifié. Erreurs de console attendues.
- **CHAT-06 — Échoué sur la fin de message, Bloqué pour les autres contextes.**
  Restauration fictive d’un long message à 360 × 800. Zone de 326 px sans
  excès horizontal, 1 520 px de contenu pour 616 visibles, défilement initial
  nul. Fin atteignable manuellement. En réduisant à 360 × 400, il reste
  216 px et le champ tient entre y=306 et 342. Ce redimensionnement ne
  reproduit pas un clavier virtuel. `aria-live=polite` présent, répétition
  vocale non évaluée. Aucun rendu `embedded` dans l’archive.

### Limites et intégrité des preuves

Les 34 [captures locales](captures/P03/d613cd3/) liées ci-dessus comprennent
16 premiers écrans, quatre pages entières et 14 états ciblés. Noms par
dimensions CSS, thème et état. Les vues de chat utilisent uniquement des
données fictives. Aucune image retouchée. Dimensions, intégrité PNG,
empreintes distinctes et contenu visuel vérifiés.

Services LLM, Pinecone, Redis, Upstash, GitHub de l’assistant et quotas réels
hors autorisation. Les reprendre séparément après accord sur l’environnement,
le coût, les données et le volume. Preview à contrôler avec accès autorisé et
interceptions en place. Autres moteurs, appareil mobile physique et lecture
vocale non exécutés. Les critères propres à L01, L-IA au-delà des scénarios
ci-dessus, L02 à L06, L-TECH, V01 et PUB restent à instruire dans leurs lots.
Aucune régression ne peut être déduite de cette seule référence.

**GIT-01 avant validation humaine, Conversation 03.** Comparaison de `git status --short --branch --untracked-files=all`,
`git rev-parse HEAD`, `git diff`, `git diff --cached` et des deux variantes
de `git diff --check`. Seuls PLAN et QA modifiés, captures non indexées.
Objets Git inchangés pour `tsconfig.tsbuildinfo` (`21227c5`) et
`next-env.d.ts` (`c4b7818`). Les deux contrôles de diff sortent à 0.
Git avertit d’une conversion future LF vers CRLF sur les deux Markdown.
Les 82 liens relatifs des cinq documents sont résolus et les mesures des
16 configurations ont été rapprochées du tableau. Aucun versionnement ou déploiement.

**Clôture documentaire du 16 décembre 2026, Conversation 03.1.** Les relevés
géométriques de P03 à 320 × 568 confirment dans les deux thèmes les intervalles
y=679–727 et y=743–793 px. La matrice indiquait par erreur le bord supérieur du
premier bouton. Les bords inférieurs sont 727 et 793 px, tous deux hors du premier
écran. Aucune nouvelle exécution applicative. Les 34 PNG d’origine totalisent
5 133 409 octets. Intégrité, dimensions et correspondance avec les liens vérifiées.
La validation autorise leur versionnement avec PLAN et QA sur `feat/portfolio-redesign`.
