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

## L01

**16 décembre 2026 · Conversation 04 · Revue humaine attendue.**
[Décision E02 et périmètre](PLAN.md). Les [32 PNG](captures/L01/working-01/)
décrivent le travail local `working-01`. Aucun commit ne contient encore le rendu.

### Journal de L01

| Date et contexte | ID | Statut | Résultat sur working-01 |
| --- | --- | --- | --- |
| 2026-12-16, dépôt | GIT-01 | Réussi | Branche et HEAD inchangés, index vide, cinq fichiers applicatifs dont un nouveau, PLAN, QA et 32 PNG. Détail ci-dessous. |
| 2026-12-16, copie isolée | RUN-01 | Réussi | `pnpm test`, sortie 0. Vitest 13,96 s, 11 suites suivies sur 11, 74/74, aucun ignoré. Stderr attendu des cas négatifs. Même résultat que P03. |
| 2026-12-16, copie isolée | RUN-02 | Réussi | `pnpm exec tsc --noEmit --incremental false`, sorties 0, aucun diagnostic avant et après le dernier build (24,24 s et 20,12 s). |
| 2026-12-16, paramètres fictifs | RUN-03 | Réussi | `pnpm build`, sortie 0 en 29,70 s. Compilation 16,4 s, 4/4 pages générées. Comme en P03, routes statiques `/` et `/_not-found`, dynamique `/api/chat`, typage sauté (T01). |
| 2026-12-16, prérequis | RUN-04 | Bloqué | T02. `pnpm lint` non lancé. Pas de commande ESLint dans le PATH ou les binaires locaux, ni dépendance directe ou configuration dédiée suivie. |
| 2026-12-16, premier passage | VIS-01 | Échoué | Branche GitHub du schéma sous le lanceur à 390 et dernier mot du résumé isolé. Reprise de la largeur du dessin, des espacements et des retours à la ligne. |
| 2026-12-16, Chromium | RUN-05 | Réussi | Aucune exception, erreur d’hydratation, ressource absente, alerte console ou requête imprévue pendant les parcours finaux, y compris bascule de thème et chat. |
| 2026-12-16, matrice | RESP-01 | Échoué | Document entier, A03 et A04 préexistantes. Aucun excès de largeur du Header ou du Hero, aucun texte sous le lanceur au sommet. |
| 2026-12-16, comparaison finale | VIS-01 | Réussi | 16 premiers écrans comparés, schéma dégagé à 390, contrôle du reste de la page et des états ciblés. Avis graphique à recueillir. |
| 2026-12-16, clavier | A11Y-01 | Échoué | Parcours L01 réussi. Le chat fermé reste tabulable et le focus peut sortir de la modal. A09 et A10. |
| 2026-12-16, couleurs | A11Y-02 | Échoué | Paires L01 mesurées conformes aux objectifs. A06 et A08 persistent hors lot. |
| 2026-12-16, mouvement | A11Y-03 | Échoué | Nom net et navigation adaptée. Transitions de 150 ms du chat toujours actives en mouvement réduit. |
| 2026-12-16, zoom et cibles | A11Y-04 | Échoué | Lecture, menu et téléchargement accessibles à 200 %. Cibles du chat encore inférieures à 44 px. |
| 2026-12-16, Header et Hero | UI-01 | Réussi | Couleurs sémantiques locales, deux thèmes et police système vérifiés. Contrastes ci-dessous. |
| 2026-12-16, identité | UI-02 | Réussi | Un h1 dès le HTML, portrait, métier et accès projets visibles dans 16/16 cas. |
| 2026-12-16, navigation | UI-03 | Réussi | Signature, six ancres et menu testés. Aucun nouvel accès CV. |
| 2026-12-16, assistant | UI-04 | Réussi | Question, sources éventuelles et réponse progressive lisibles avec ou sans dessin. Profils et contact conservés. Aucun nouveau déclencheur. |

### Version testée et isolation

- Windows 10, relevés en UTC le 16 décembre, fuseau de travail Africa/Casablanca.
  Node 24.14.0, pnpm 10.34.5, Next 16.2.6, Python 3.14.3, Playwright 1.62.0,
  Chromium 151.0.7922.34 sans interface. Base `feat/portfolio-redesign` à
  `788d7efaee41cf6d36c385c4f6b6419324efa5f1`, identique hors documentation à
  `d613cd374ab8df495978af864c4b27bbfb5b6f8f`. Arbre initial propre.
- Archive Git extraite hors dépôt. Dépendances locales copiées, jonctions
  pnpm recréées. Avant exécution, contrôle des scripts, des simulations réseau
  et des suites découvertes. Aucun fichier d’environnement, `app/chat`, test
  local du retriever ou cache Next initial. Variables système sélectionnées,
  pnpm hors ligne, télémétrie coupée, paramètres fictifs de [P03](#p03) pour
  le seul processus de build. Aucune installation.
- Superposition de tous les changements applicatifs suivis et non suivis,
  aucune suppression. Préfixes SHA-256 comparés au dépôt avant et après build.
  `app/globals.css` → `b416ed83c877`, `app/layout.tsx` → `98e47d2a9bcf`,
  `components/header.tsx` → `9a001384874a`, `components/hero.tsx` → `8a63f030c05e`,
  nouveau `components/assistant-diagram.tsx` → `5da3839bbe0e`.
- Origine locale `http://127.0.0.1:18314/`. Avant navigation, Playwright
  sert le HTML prérendu et ses ressources locales, neutralise Analytics,
  bloque les service workers et refuse le reste. Aucun serveur Next actif.
  GET du chat simulé avec liste vide une fois par montage de la matrice.
  Aucun historique réel, aucun service externe, aucune Preview ni production.
  Le contrôle du téléchargement utilise un serveur local limité au PDF public.
- Un passage intermédiaire a rencontré un HTML indisponible pendant la
  reconstruction. Mesures écartées et matrice entière rejouée sur la sortie
  finale. Le premier essai de téléchargement intercepté a été annulé par
  Chromium. Reprise en boucle locale et capture complète du zoom via CDP.

### Comparaison du premier écran

Même viewport CSS, thème système vérifié, anglais en-US, DPR 1, zoom 100 %,
menu et chat fermés, défilement nul. Attendre l’hydratation, le GET simulé,
`document.fonts.ready`, le décodage des images puis 350 ms. Vérifier dans le
DOM les textes exacts E02 et le lien « View selected work » vers `#projects`.
Les colonnes numériques valent pour les deux thèmes, en px CSS.

| Format | Clair | Sombre | Bas du lien projets P03 → L01 | Document scrollWidth / clientWidth | Haut de #projects L01 |
| --- | --- | --- | ---: | ---: | ---: |
| 320 × 568 | [P03](captures/P03/d613cd3/320x568-light-hero.png) → [L01](captures/L01/working-01/320x568-light-hero.png) | [P03](captures/P03/d613cd3/320x568-dark-hero.png) → [L01](captures/L01/working-01/320x568-dark-hero.png) | 793 → 434,41 | 358 / 320 | 7 073,03 |
| 360 × 740 | [P03](captures/P03/d613cd3/360x740-light-hero.png) → [L01](captures/L01/working-01/360x740-light-hero.png) | [P03](captures/P03/d613cd3/360x740-dark-hero.png) → [L01](captures/L01/working-01/360x740-dark-hero.png) | 736 → 443,72 | 360 / 360 | 6 807,97 |
| 360 × 800 | [P03](captures/P03/d613cd3/360x800-light-hero.png) → [L01](captures/L01/working-01/360x800-light-hero.png) | [P03](captures/P03/d613cd3/360x800-dark-hero.png) → [L01](captures/L01/working-01/360x800-dark-hero.png) | 736 → 443,72 | 360 / 360 | 6 807,97 |
| 390 × 844 | [P03](captures/P03/d613cd3/390x844-light-hero.png) → [L01](captures/L01/working-01/390x844-light-hero.png) | [P03](captures/P03/d613cd3/390x844-dark-hero.png) → [L01](captures/L01/working-01/390x844-dark-hero.png) | 643 → 450,66 | 390 / 390 | 6 560,16 |
| 768 × 1024 | [P03](captures/P03/d613cd3/768x1024-light-hero.png) → [L01](captures/L01/working-01/768x1024-light-hero.png) | [P03](captures/P03/d613cd3/768x1024-dark-hero.png) → [L01](captures/L01/working-01/768x1024-dark-hero.png) | 510 → 447,75 | 768 / 768 | 4 904,75 |
| 1024 × 768 | [P03](captures/P03/d613cd3/1024x768-light-hero.png) → [L01](captures/L01/working-01/1024x768-light-hero.png) | [P03](captures/P03/d613cd3/1024x768-dark-hero.png) → [L01](captures/L01/working-01/1024x768-dark-hero.png) | 599 → 562,52 | 1024 / 1024 | 3 553,75 |
| 1440 × 900 | [P03](captures/P03/d613cd3/1440x900-light-hero.png) → [L01](captures/L01/working-01/1440x900-light-hero.png) | [P03](captures/P03/d613cd3/1440x900-dark-hero.png) → [L01](captures/L01/working-01/1440x900-dark-hero.png) | 570 → 572,69 | 1440 / 1440 | 3 508,25 |
| 1920 × 1080 | [P03](captures/P03/d613cd3/1920x1080-light-hero.png) → [L01](captures/L01/working-01/1920x1080-light-hero.png) | [P03](captures/P03/d613cd3/1920x1080-dark-hero.png) → [L01](captures/L01/working-01/1920x1080-dark-hero.png) | 570 → 572,69 | 1920 / 1920 | 3 508,25 |

À 320 × 568, le lien mesure 162,5 × 48 px, de y=386,41 à 434,41.
Le lanceur commence à y=484. Les deux actions et les profils sont lisibles.
Le courriel de Contact finit toujours à x=358,27. À 320, seule cette section
dépasse. À 360, le texte atteint la marge sans élargir le document.
Aucun rognage ajouté. Contrôles complémentaires sur 21 largeurs de 319 à 1280,
dont 357/358/359, 639/640/641, 767/768/769 et 1023/1024/1025.
Sur ces largeurs, aucun excès horizontal mesuré dans les deux zones L01.

Balayage géométrique des fragments de texte par pas de 40 px jusqu’en bas,
complété par des parcours de la page à 320, 390 et 1440 dans les deux thèmes.
A04 peut encore toucher du texte en défilant, y compris dans la partie basse
du Hero à 320 et au Footer à 390. Les intersections sont des risques ponctuels.
Aucune détectée à 1440 et 1920. Pages entières après modification à
[390 clair](captures/L01/working-01/390x844-light-full.png),
[390 sombre](captures/L01/working-01/390x844-dark-full.png),
[1440 clair](captures/L01/working-01/1440x900-light-full.png) et
[1440 sombre](captures/L01/working-01/1440x900-dark-full.png).

**Critique.** À 1440, le nom sur deux lignes domine et la photo de 112 px
libère la seconde colonne. Le fond clair reste proche de Skills. En sombre,
la rupture avec la palette précédente y est plus visible. Le lanceur bleu
conserve une forte présence dans les deux thèmes. À 390, la photo de 78 px
et les deux actions tiennent ensemble au premier écran. Le dessin se lit en
entier après un court défilement, en [clair](captures/L01/working-01/390x844-light-diagram.png)
et en [sombre](captures/L01/working-01/390x844-dark-diagram.png).
L’empilement repousse le début de Projects de 187 px à 390 et de 452,5 px à
768. La hauteur de Skills reste celle de P03 à chaque format. L’ordre reste
inchangé jusqu’à L02. Le chemin direct vers les projets est donc important.

### Détail UI et accessibilité

**UI-01 et A11Y-02.** Les variables existantes prennent leurs valeurs L01
dans `.portfolio-intro`. `light-dark()` suit le `color-scheme` existant.
Sur cette machine, `FontFace` avec `local()` ne trouve ni IBM Plex Sans ni
Geist. Les ressources internes de Next ne sont pas une famille installée
pour le site. Aucun téléchargement. CDP confirme Segoe UI Bold pour le nom
et la signature, Segoe UI Semibold pour le métier, dans les deux thèmes.
Les autres systèmes peuvent rendre une autre police et d’autres retours à la ligne.

À 390, couleurs calculées et couches de fond compositées sur canvas sRGB,
méthode de luminance de P03, hors anticrénelage. Contrastes arrondis.

| Paire rendue | Clair | Sombre |
| --- | ---: | ---: |
| Nom, signature et contact sur la toile | 13,67 | 16,50 |
| Work, métier et focus sur la toile | 5,16 | 8,80 |
| Résumé et profils | 5,52 | 9,33 |
| Texte de View selected work sur pétrole | 5,49 | 8,80 |
| Titre du schéma sur sa surface | 12,54 | 13,25 |
| Explication des sources | 5,06 | 7,49 |
| If needed et traits | 4,73 | 7,07 |
| Organisme de certification, inchangé | 2,68 | 8,35 |
| Icône blanche du lanceur, inchangée | 7,72 | 3,44 |
| Accueil du chat / croix, inchangés | 1,00 / ≈ 1,00 | 18,85 / 1,00 |

**UI-02, UI-04 et A11Y-03.** À 390, les deux thèmes sans JavaScript rendent
le même premier écran que les captures hydratées, SHA-256 identiques par thème.
Avec ou sans réduction, opacité 1, filtre, transformation et animation absents
du h1 et de son suffixe. Défilement doux remplacé par `auto` sous `reduce`.
Dans l’arbre Chromium en anglais, main, navigation Main, région au nom de
l’auteur, un h1, six h2, 22 h3 et deux h4. La photo adjacente a une alternative
vide pour éviter la répétition du nom. GitHub, LinkedIn et Email conservent
leurs destinations, contrôlées sans visite. Le texte de la figure expose
la question, le recours facultatif au CV ou aux fichiers GitHub et la réponse
qui apparaît progressivement. Le dessin statique est exclu de l’arbre.
Titre et description des métadonnées conformes à E02.

**UI-03 et A11Y-01.** À 320 clair, 390 sombre et 1440 clair, signature vers
`/` et deux liens du Hero par clic et Entrée. Après activation au clavier,
Tab poursuit dans Projects ou Contact. Six destinations de navigation
par clic, clavier et accès direct depuis un contexte vierge. Les sections
arrivent à moins de 1 px du bord inférieur du Header, haut de 60 px puis
72 px à partir de 768. Le h2 Projects commence à y=156,03, 156,16 et
132,25 respectivement. Voir les ancres à
[390](captures/L01/working-01/390x844-dark-projects-anchor.png) et
[1440](captures/L01/working-01/1440x900-light-projects-anchor.png).

[Menu clair](captures/L01/working-01/390x844-light-menu.png) et
[menu sombre](captures/L01/working-01/390x844-dark-menu.png). En mode compact,
Tab saute les liens repliés. Maj + Tab revient au bouton. Espace ouvre,
Tab atteint Work, Échap ferme et rend le focus au bouton. Entrée ouvre
également et la sélection ferme. Nom Open navigation ou Close navigation,
`aria-expanded` synchronisé et cible unique `main-links`.
Anneau de 2 px décalé de 3 px sur le [bouton](captures/L01/working-01/390x844-dark-focus-nav.png)
et sur [Work](captures/L01/working-01/1440x900-light-focus-nav.png).

**A11Y-04.** Zoom réel `chrome.tabs.setZoom` et `getZoom` à 2, confirmé par
CDP. De 1418 × 802 à 709 × 401 CSS, DPR 2, largeur du document 709.
[Clair](captures/L01/working-01/709x401-light-zoom200-hero.png) et
[sombre](captures/L01/working-01/709x401-dark-zoom200-hero.png).
Les actions demandent un défilement à ce zoom. Menu, Contact (h2 à y=119,75),
téléchargement existant avec SHA-256 identique au fichier public, ouverture,
saisie et Échap dans le chat réussis. À zoom normal, bouton du menu
44 × 44, liens et profils au moins 44 × 44, actions hautes de 48 px.

**Contrôle indirect du chat.** À 390 dans les deux thèmes, panneau de
358 × 812. [Accueil clair](captures/L01/working-01/390x844-light-chat.png)
et [sombre](captures/L01/working-01/390x844-dark-chat.png). Clic et Entrée,
fermeture par Échap, croix et clic extérieur, brouillon conservé. Un POST
simulé par thème, deux clés attendues, réponse Markdown fictive rendue et
conservée à la réouverture. Aucun test de persistance serveur ou de cadence
du flux. Comme en P03, la croix (28 × 28) et le champ (274 × 36) restent
tabulables panneau fermé. Maj + Tab sort vers le footer, Échap peut laisser
le focus caché. Cible `portfolio-assistant` absente, envoi 36 × 36. L-IA reste
à instruire. Aucun essai avec appareil physique, lecteur d’écran, autre moteur
ou variante intégrée. Ces relevés ne constituent pas une certification.

**Intégrité.** Relecture de `git status --short --branch --untracked-files=all`,
`git rev-parse HEAD`, des diffs suivis et indexés et des ajouts. Les deux
`git diff --check` avec et sans `--cached` sortent à 0. Avertissements LF vers
CRLF sur les fichiers texte. `tsconfig.tsbuildinfo` et `next-env.d.ts`
inchangés dans le dépôt. Un journal graphique temporaire de Chromium a été
déplacé hors dépôt. Les 34 captures de P03 restent intactes. Les 32 PNG L01
totalisent 4 272 455 octets, dimensions et empreintes distinctes vérifiées.
Aucune mise en index, publication ou généralisation des propositions de DESIGN.

## L01.1

**16 décembre 2026 · Conversation 04.2 · Revue humaine attendue.**
La revue 04.1 a identifié L01-R01. Le résultat UI-03 de [working-01](#l01)
couvrait la destination et le défilement. Il ne mesurait pas la continuité
du document lors de l’activation de la signature. Les résultats ci-dessous
complètent ce contrôle. [Preuves working-02](captures/L01/working-02/).

### L01-R01 · Comparaison sur trois builds locaux

Sur Chromium, **working-01 perd le brouillon à chaque activation testée**.
Le lien HTML vers la racine recharge la page, le chat s’initialise de nouveau et
redemande l’historique. Les témoins sans navigation isolent la cause.
Le défaut de continuité est une régression de L01. Les écarts de défilement,
de fragment et de fermeture du menu de P03 sont distincts.

**Reproduction.** Contexte vierge par essai, 390 × 844 sombre puis
1440 × 900 clair. Après hydratation et GET fictif, ouvrir le chat, saisir
« QA fictive 042 » sans envoi, fermer par Échap, effectuer le parcours,
puis rouvrir et comparer la valeur du champ. Pour le témoin, rouvrir
immédiatement. Pour la racine, défiler à y=560 sans fragment. Pour le
parcours Hero, suivre le lien vers les projets après fermeture. Pour l’accès
direct, charger `/#projects` avant d’ouvrir le chat.

- Clic puis essai indépendant par Entrée pour chaque départ, mouvement réduit.
  Sur mobile, ouvrir aussi le menu au clavier, Tab sur le premier lien puis
  deux Maj + Tab vers la signature. Stabiliser le défilement de départ avant
  activation. Refaire le parcours Hero au clic en mouvement normal, menu
  ouvert à 390. Soit deux témoins et quatorze activations par version.
- Compter les requêtes de type `document` et les GET de `/api/chat` dès le
  départ. Vérifier aussi `performance.timeOrigin`, l’URL, `scrollY`, le focus
  et la visibilité des liens avant de rouvrir. Les totaux incluent le premier
  chargement. Un seul document signifie que l’origine temporelle est restée
  identique. Les requêtes de composants React sont comptées séparément.
  En P03, trois requêtes RSC pour le témoin et l’accès direct, quatre
  pour les autres parcours. Aucune sur les deux versions L01.
  Aucun POST. Positions en px CSS dans l’ordre mobile puis ordinateur.

| Version et départ | Brouillon | Documents / GET | URL finale | y final |
| --- | --- | --- | --- | --- |
| Chaque version, témoin à la racine | Conservé | 1 / 1 | `/` | 0 / 0 |
| P03, racine défilée | Conservé | 1 / 1 | `/` | 560 / 560 |
| P03, lien du Hero | Conservé | 1 / 1 | `/` | 6 373 / 3 468 |
| P03, accès direct | Conservé | 1 / 1 | `/#projects` | 0 / 0 |
| working-01, chacun des trois départs | Perdu | 2 / 2 | `/` | 0 / 0 |
| working-02, chacun des trois départs | Conservé | 1 / 1 | `/` | 0 / 0 |

**Focus et menu.** Dans les témoins, Échap laisse le focus sur la saisie
masquée (A09). Après activation, P03 garde le focus sur la signature et le
menu mobile ouvert s’il l’était. working-01 repart sur `body`, menu fermé.
working-02 replie le menu et garde le focus sur la signature, avec anneau
au clavier. Voir [mobile](captures/L01/working-02/390x844-dark-signature.png),
[ordinateur](captures/L01/working-02/1440x900-light-signature.png) et
[brouillon à la réouverture](captures/L01/working-02/390x844-dark-draft.png).

À 767 px, Tab, Tab, Espace, Tab placent le focus sur le premier lien.
Sur P03, le passage à 768 le perd au profit de `body` et Échap reste sans
effet au retour. Sur les deux versions L01, Work reste visible et ciblé
[à 768](captures/L01/working-02/768x844-light-resize.png) puis
[à 767](captures/L01/working-02/767x844-light-resize.png). Le menu reste
ouvert au retour, Échap le replie et rend le focus au bouton. Aucune
correction de cette bascule.

**Choix technique.** Seule la signature de [Header](../../components/header.tsx)
change. `Link` garde `href="/"`, le nom et les classes. Un premier essai
avec fermeture et défilement explicite conservait encore le fragment en
accès direct. Un deuxième limité aux URL sans paramètres laissait
`/?qa=1#projects` en place. Dans la version finale, `onNavigate` ferme le
menu et, sur le chemin `/`, remplace la navigation du routeur par un retour
local au sommet. `pushState` ajoute une entrée uniquement pour retirer un
fragment ou des paramètres. `scrollTo(0, 0)` suit le comportement CSS.
Le préchargement de la racine est désactivé. Les autres chemins restent
du ressort de Next. Aucun changement du chat ou stockage du brouillon.

### Isolation et intégrité des versions

- Windows 10, 16 décembre 2026 UTC, fuseau de travail Africa/Casablanca.
  Node 24.14.0, pnpm 10.34.5, Next 16.2.6, Python 3.14.3, Playwright 1.62.0,
  Chromium 151.0.7922.34 sans interface. Archives hors dépôt de
  `d613cd374ab8df495978af864c4b27bbfb5b6f8f` pour P03 et
  `788d7efaee41cf6d36c385c4f6b6419324efa5f1` pour L01. Superposition des
  modifications locales suivies et non suivies de L01, dont le schéma.
  Dépendances locales copiées ou reliées par liens physiques à la copie QA
  isolée de même lockfile, jonctions pnpm internes. Aucun fichier d’environnement,
  cache Next initial, `app/chat` ou test ignoré du retriever. Mocks et onze
  suites vérifiés. Environnement restreint, pnpm hors ligne, télémétrie
  désactivée et paramètres fictifs de [P03](#p03) pour les builds.
- Contrôle SHA-256 avant et après build. P03 comparé à son archive, Header
  `b35095b8a3d7`. Les cinq empreintes de working-01 concordent avec le relevé
  précédent. Pour working-02, seul le Header passe de `9a001384874a` à
  `cb801991a629`. CSS `b416ed83c877`, layout `98e47d2a9bcf`, Hero
  `8a63f030c05e` et schéma `5da3839bbe0e` inchangés. Le premier build de
  chaque copie réécrit uniquement `next-env.d.ts` parmi les fichiers suivis.
- Origine `http://127.0.0.1:18442/`. Interception Playwright avant navigation,
  service workers du site bloqués, GET du chat simulé par `[]`, POST interdit,
  Analytics neutralisé, autres requêtes refusées par défaut. HTML, ressources
  et réponses RSC de la racine servis depuis le build correspondant
  (`index.rsc`, segments et métadonnées). Un serveur en boucle locale sert
  uniquement le PDF existant au contrôle de zoom. Aucun serveur Next actif.
  Ces observations portent sur le client hydraté avec sorties statiques.
  Routage serveur, caches distants, Preview, production et services réels
  non vérifiés. Aucun identifiant ni historique réel recueilli.
- Lors d’un essai intermédiaire, le filtre de chemins a rejeté un fichier
  JavaScript généré dont le nom finissait par `..js`. Hydratation bloquée.
  Essais écartés puis rejoués avec correspondance exacte aux fichiers
  présents sous `.next/static` dans la copie. Les essais sans JavaScript
  signalent le blocage attendu du script par Chromium.

### Journal du 16 décembre 2026 · L01.1

| Contrôle | Statut | Observation et portée |
| --- | --- | --- |
| UI-03 · reprise working-01 | Échoué | L01-R01 reproduit sur 14/14 activations, deux témoins réussis. |
| UI-03 · essais intermédiaires | Échoué | Fragment conservé en entrée directe, puis cas avec paramètres non résolu. |
| GIT-01 | Réussi | `feat/portfolio-redesign`, HEAD `788d7ef` inchangé. Index vide. État, diffs, ajouts et deux `diff --check` relus. Avertissements LF vers CRLF. Seuls Header, PLAN, QA et les nouvelles preuves diffèrent du début de 04.2. |
| RUN-01 | Réussi | `pnpm test`, sortie 0, Vitest 6,63 s. 11/11 fichiers, 74/74 tests, aucun ignoré. Stderr des cas négatifs attendus. Le test local du retriever est absent de la copie. |
| RUN-02 | Réussi | `pnpm exec tsc --noEmit --incremental false`, sorties 0 avant et après build (21,02 s et 24,79 s), aucun diagnostic. |
| RUN-03 | Réussi | `pnpm build`, sortie 0 en 27,44 s, 4/4 pages. Routes statiques `/`, `/_not-found`, dynamique `/api/chat`. Typage sauté par Next (T01). |
| RUN-04 | Bloqué | T02. Exécutable ESLint absent du PATH et des binaires locaux, aucune dépendance directe ou configuration dédiée. `pnpm lint` non lancé. |
| RUN-05 | Réussi | Aucun incident inattendu de console, hydratation, ressource ou réseau sur le passage final, y compris navigation, changement de thème, chat et zoom. |
| RESP-01 | Échoué | A03 et A04 préexistantes. Toutes les sections parcourues. Aucun excès du Header ou du Hero dans la matrice ni sur 22 largeurs de 319 à 1280 px. |
| VIS-01 | Réussi | Les 32 vues comparables ont les mêmes SHA-256 que working-01. Revue visuelle des deux thèmes, y compris pages entières et états ciblés. |
| A11Y-01 | Échoué | Navigation L01 au clavier réussie. A09 et A10 persistent. Champ et croix tabulables chat fermé, focus sortant vers le footer, cible `portfolio-assistant` absente. |
| A11Y-02 | Échoué | Paires L01 inchangées. A06 et A08 persistent. Certification à 2,68 en clair, accueil clair et croix à environ 1 dans les cas défaillants. |
| A11Y-03 | Échoué | H1 net avec et sans JavaScript, défilement de `smooth` à `auto` en réduction. Transitions du lanceur et du calque toujours à 150 ms. |
| A11Y-04 | Échoué | Zoom réel réussi pour la lecture, la navigation, Contact, le téléchargement local et la saisie. Croix 28 × 28, champ haut de 36 et envoi 36 × 36 sous la cible de confort. |
| UI-01 | Réussi | Segoe UI Bold pour signature et nom, Semibold pour le métier. À 390, mesures sRGB identiques à L01. Signature 13,67 / 16,50, focus et Work 5,16 / 8,80, bouton projets 5,49 / 8,80, minimum du schéma 4,73 / 7,07. |
| UI-02 | Réussi | 16/16 premiers écrans avec h1 unique, nom, métier, portrait et CTA projets visibles. Textes et métadonnées E02 inchangés. |
| UI-03 · working-02 | Réussi | 14/14 activations et deux témoins réussis. Six ancres, deux actions du Hero, clavier, redimensionnement, fermeture du menu et historique vérifiés. |
| UI-04 | Réussi | Arbre accessible en anglais, main, navigation Main, 1 h1, 6 h2, 22 h3, 2 h4. Question, sources facultatives et réponse progressive lisibles sans dessin. Profils et contact conservés sans visite externe. Aucun nouvel accès au CV ou au chat. |

**Navigation.** À 320 clair, 390 sombre et 1440 clair, chaque ancre a été
testée au clic, au clavier et en accès direct. La cible se place à 1 px près
sous le Header de 60 ou 72 px. Le h2 Projects commence à y=156,03, 156,16 et
132,25. Tab après Entrée sur les liens du Hero poursuit dans la section
choisie. Menu nommé, `aria-expanded` synchronisé, `main-links` unique,
liens repliés sautés, Espace et Entrée ouvrent, Échap restitue le focus.
À 390, bouton et liens hauts de 44 px, actions de 48 px.

À 390 et 1440, après un retour depuis les projets, Précédent restaure
`/#projects` à y=6 500 et 3 436, Suivant retrouve `/` à y=0. Même résultat
avec `/?qa=1#projects` comme point de départ. Une seconde activation à la
racine n’ajoute aucune entrée. À 390, `/?qa=1` et `/?qa=1#contact` reviennent
également à `/`, y=0. Un seul document et un seul GET dans chaque parcours.

### Preuves working-02

Chromium en-US, même stabilisation que working-01, DPR 1 et zoom 100 %
sauf indication contraire. Thème système et couleurs calculées vérifiés.
Les premières vues gardent le portrait près du nom et le schéma en seconde
colonne au large. À 320, le lien projets finit à y=434,41 avant le lanceur
à y=484. Le schéma empilé et la rupture de fond vers Skills en sombre
restent soumis à la revue de L01.

| Vue | Captures |
| --- | --- |
| 320 × 568 | [Clair](captures/L01/working-02/320x568-light-hero.png) · [Sombre](captures/L01/working-02/320x568-dark-hero.png) |
| 360 × 740 | [Clair](captures/L01/working-02/360x740-light-hero.png) · [Sombre](captures/L01/working-02/360x740-dark-hero.png) |
| 360 × 800 | [Clair](captures/L01/working-02/360x800-light-hero.png) · [Sombre](captures/L01/working-02/360x800-dark-hero.png) |
| 390 × 844 | [Clair](captures/L01/working-02/390x844-light-hero.png) · [Sombre](captures/L01/working-02/390x844-dark-hero.png) |
| 768 × 1024 | [Clair](captures/L01/working-02/768x1024-light-hero.png) · [Sombre](captures/L01/working-02/768x1024-dark-hero.png) |
| 1024 × 768 | [Clair](captures/L01/working-02/1024x768-light-hero.png) · [Sombre](captures/L01/working-02/1024x768-dark-hero.png) |
| 1440 × 900 | [Clair](captures/L01/working-02/1440x900-light-hero.png) · [Sombre](captures/L01/working-02/1440x900-dark-hero.png) |
| 1920 × 1080 | [Clair](captures/L01/working-02/1920x1080-light-hero.png) · [Sombre](captures/L01/working-02/1920x1080-dark-hero.png) |
| Pages entières à 390 | [Clair](captures/L01/working-02/390x844-light-full.png) · [Sombre](captures/L01/working-02/390x844-dark-full.png) |
| Pages entières à 1440 | [Clair](captures/L01/working-02/1440x900-light-full.png) · [Sombre](captures/L01/working-02/1440x900-dark-full.png) |
| Schéma à 390 | [Clair](captures/L01/working-02/390x844-light-diagram.png) · [Sombre](captures/L01/working-02/390x844-dark-diagram.png) |
| Menu à 390 | [Clair](captures/L01/working-02/390x844-light-menu.png) · [Sombre](captures/L01/working-02/390x844-dark-menu.png) |
| Focus de navigation | [390](captures/L01/working-02/390x844-dark-focus-nav.png) · [1440](captures/L01/working-02/1440x900-light-focus-nav.png) |
| Ancre Projects | [390](captures/L01/working-02/390x844-dark-projects-anchor.png) · [1440](captures/L01/working-02/1440x900-light-projects-anchor.png) |
| Chat à 390 | [Clair](captures/L01/working-02/390x844-light-chat.png) · [Sombre](captures/L01/working-02/390x844-dark-chat.png) |
| Contact à 320 | [Clair](captures/L01/working-02/320x568-light-contact.png) · [Sombre](captures/L01/working-02/320x568-dark-contact.png) |
| Zoom 200 % | [Clair](captures/L01/working-02/709x401-light-zoom200-hero.png) · [Sombre](captures/L01/working-02/709x401-dark-zoom200-hero.png) |

**Contact et recouvrements.** Dans les deux thèmes à 320, le courriel finit
à x=358,27 pour un lien finissant à 304. Document à 358 / 320 comme en P03.
À 360, la marge est consommée sans excès du document. Le lanceur recouvre
une partie du texte LinkedIn à l’ancre Contact à 320. Le balayage des
fragments par pas de 40 px ne relève aucun texte couvert au sommet des
16 configurations. Le risque subsiste en défilant, notamment au footer
à 390. A03 et A04 restent hors du correctif.

**Zoom et limites.** `chrome.tabs.setZoom` et `getZoom` à 2, dimensions
confirmées par CDP. 1418 × 802 deviennent 709 × 401 CSS, DPR 2, largeur du
document 709. Les actions restent accessibles par défilement. Contact à
y=119,75 pour le h2, PDF téléchargé identique par SHA-256 au fichier public
de la copie, saisie fictive et fermeture du chat par Échap dans les deux
thèmes. Aucun appareil physique, lecteur d’écran, autre moteur, envoi de
message ou contrôle de persistance serveur. Les résultats concernent
l’interface locale et ne valent pas certification d’accessibilité.

Les 39 PNG de working-02 totalisent 4 619 010 octets. Dimensions, intégrité et
empreintes distinctes vérifiées. Les 34 PNG P03, les 32 PNG working-01,
`next-env.d.ts` et `tsconfig.tsbuildinfo` du dépôt sont intacts. Aucun
versionnement, déploiement ou changement de DESIGN.

## Validation de L01

**16 décembre 2026 · Revue 04.3 et clôture 04.4.** Après l’avis indépendant
« APPROVED WITH NON-BLOCKING OBSERVATIONS », Noureddine a validé explicitement
[working-02](#l011). Cette décision couvre L01 et sa correction L01.1.
L01-R01 est considéré comme corrigé sur le client hydraté testé en 04.2.
Les échecs historiques, les limites du protocole et le blocage T02 subsistent.

La revue 04.3 a confronté le diff, le code installé de Next.js 16.2.6 et les
preuves. Les 105 PNG se décodent, les 34 de P03 concordent avec Git et les
32 vues communes de L01 ont des SHA-256 identiques. Les 14 rapports de contraste
recalculés sur les couleurs déclarées concordent avec le tableau de L01.
Les parcours et compteurs réseau restent ceux de 04.2. La revue statique
n’a pas rejoué les tests, le build ou le navigateur.

| Observation non bloquante | Portée et contrôle à reprendre |
| --- | --- |
| OBS-01 | Vérifier la normalisation de `/#` et `/?` par la signature, notamment après Location. Un séparateur vide peut échapper au contrôle de `hash` et `search`. |
| OBS-02 | Rejouer `/?qa=1` → ancre interne Projects → signature → Précédent → Suivant. Vérifier URL, paramètres perçus par le routeur, défilement, brouillon et compteurs. Aucune désynchronisation établie. |
| OBS-03 | Pour T03, étudier un scénario frontend reproductible avec interception avant navigation. Les PNG seuls ne démontrent ni la continuité du document ni le nombre de GET. |

**GIT-01 · Préparation du versionnement.** Branche locale et distante à
`788d7efaee41cf6d36c385c4f6b6419324efa5f1` avant versionnement. Les cinq
préfixes SHA-256 de working-02 ont été contrôlés à nouveau en 04.4.
Le passage de clôture ajoute les décisions documentaires sans retoucher
le code testé ou les captures. Les résultats RUN et UI de 04.2 restent
attachés à cette version applicative.

### Preview de L01

**16 décembre 2026 · Conversation 04.4.** Commit applicatif
[`68341d1d17cd56233d3104257c5aab6da2fceef6`](https://github.com/noureddineFatimi/noureddineFatimi.github.io/commit/68341d1d17cd56233d3104257c5aab6da2fceef6)
sur `feat/portfolio-redesign`. Le suivi documentaire de clôture vient après ce SHA.

| Contrôle | Statut | Preuve et portée |
| --- | --- | --- |
| GIT-01 | Réussi | 79 fichiers, soit cinq sources, trois documents et 71 PNG. Sources et PNG identiques octet par octet à l’index avant commit. Les deux `diff --check` réussissent, avertissements LF vers CRLF. Après push, `git ls-remote` confirme le SHA complet, arbre et index propres. |
| REF-01 · déploiement | Réussi | [Déploiement GitHub 8607103285](https://api.github.com/repos/noureddineFatimi/noureddineFatimi.github.io/deployments/8607103285) associé au SHA ci-dessus, environnement Preview. [Statut](https://api.github.com/repos/noureddineFatimi/noureddineFatimi.github.io/deployments/8607103285/statuses) `success` à 17 h 03 min 17 s UTC. |
| REF-01 · rendu | Bloqué | GET anonyme de la [Preview Vercel](https://noureddine-fatimi-github-d61b7cafq.vercel.app/) sans JavaScript. HTTP 302 vers `vercel.com/sso-api`, redirection non suivie. Aucun appel au chat. |

La validation humaine porte sur working-02 en local. Console, rendu, navigation
et chat sur cette Preview restent à vérifier avec accès autorisé et interception
avant navigation. Aucun service réel du chat ni environnement de production
n’a été testé. Les contrôles CHAT-01 à CHAT-06 de L-IA restent à exécuter.

## L-IA

**16 décembre 2026 · Conversation 05.1 · working-01 validé en local par Noureddine.**
[D1 à D3](DESIGN.md#l-ia--conversation-panel) validées pour l’implémentation.
Les résultats concernent le client local. Le lot reste ouvert.

### Version et protocole de L-IA

Windows 10.0.19045, fuseau de travail Africa/Casablanca, Node 24.14.0,
pnpm 10.34.5, Next 16.2.6, Playwright Python 1.62.0 et Chromium 151.0.7922.34
sans interface. Branche `feat/portfolio-redesign`, HEAD initial et final
`68c1cf18ba4c5397a26a12f55c05f9748b9b0062`. Seuls PLAN et QA différaient
de `68341d1` avant la mission. Arbre initial propre.

- Archive Git hors dépôt, quatre sources superposées, dépendances existantes
  copiées, 2 408 jonctions internes vérifiées. Reprise avec Robocopy pour les
  chemins longs. Aucun fichier d’environnement réel, cache Next initial,
  `app/chat` ou test local du retriever. Scripts, découverte des onze suites
  et simulations examinés. Variables système sélectionnées, pnpm hors ligne,
  télémétrie désactivée, connexions Node externes bloquées et paramètres
  fictifs du [build P03](#p03) limités aux processus de compilation.
- Sources finales vérifiées par préfixes SHA-256 avant et après exécution.
  `app/page.tsx` → `f3ad08cb163b`, `components/header.tsx` → `516b40f9988c`,
  `components/portfolio-chat.tsx` → `9971a1b385b2`,
  `components/portfolio-chat.module.css` → `27745d698ee4`.
  Entre les captures et le dernier build, retrait d’une ligne vide finale
  dans chacun des deux fichiers du chat. Les onze ressources JS et CSS
  référencées par le HTML testé sont identiques octet par octet après ce retrait.
- HTML prérendu et ressources du build de l’accueil, client hydraté sans
  serveur Next. Interception Playwright **avant** navigation, contextes
  vierges, service workers du site bloqués, Analytics neutralisé, refus
  par défaut. Origine `http://127.0.0.1:18551/` pour la matrice, même hôte
  aux ports 18552 (échanges), 18553 (accessibilité), 18554 (signature),
  18555 (zoom), 18557 (défilement) et 18558 (ancres et compléments).
  GET remplacés par des listes fictives ou un échec contrôlé. POST interceptés,
  erreurs simulées ou réponse d’un serveur de test en boucle locale, qui sert
  aussi le seul PDF public pour le contrôle de téléchargement.
- Build temporaire distinct pour `http://127.0.0.1:18556/embedded` et
  `http://127.0.0.1:18556/initial`. Chaque montage est entouré de deux boutons
  témoins. Pas de route ajoutée au dépôt. Historique et questions fictifs,
  aucune valeur d’identifiant dans les preuves. Aucun appel réel, aucune Preview.

### Journal du 16 décembre 2026 · L-IA

| Contrôle et passage | Statut | Résultat |
| --- | --- | --- |
| GIT-01 | Réussi | État, HEAD, diff complet, index et ajouts vérifiés. Deux lignes vides finales corrigées. Les deux `diff --check` passent. Aucun changement de `next-env.d.ts`, `tsconfig.tsbuildinfo`, lockfile ou ancienne preuve dans le dépôt. |
| RUN-01 | Réussi | `pnpm test`, code 0. Vitest 5,89 s au dernier passage, 11 fichiers sur 11, 74 tests réussis, aucun ignoré. Test local absent par construction. Ces suites ne couvrent pas le client. |
| RUN-02 | Réussi | `pnpm exec tsc --noEmit --incremental false`, code 0, aucun diagnostic. Dernier passage après build en 20,79 s. |
| RUN-03 | Réussi | `pnpm build`, code 0 en 31,14 s, compilation 18,7 s. 4/4 pages, statiques `/` et `/_not-found`, dynamique `/api/chat`. Typage sauté par Next (T01). Le build supplémentaire avec les deux montages temporaires a également réussi. |
| RUN-04 | Bloqué | T02 préexistant. Aucune commande ESLint dans le PATH ou les binaires du projet, aucune dépendance directe ni configuration dédiée suivie. `pnpm lint` non lancé. |
| RUN-05 | Réussi | Aucun avertissement ou échec inattendu au chargement, changement de thème, navigation, zoom ou chat. Les quatre échecs réseau provoqués par thème et ceux des reprises sont attendus. |
| VIS-01 · premier rendu | Échoué | Petit coin du bouton flottant visible sous le panneau. Espacement irrégulier entre blocs Markdown. Masquage du bouton flottant à l’ouverture, reprise des marges et du code. |
| CHAT-02 · premier contrôle renforcé | Échoué | Tab confiné et fond masqué dans l’arbre, mais `focus()` pouvait encore atteindre la signature. Ajout de `inert` sur main pendant l’ouverture et reprise des contrôles. |
| RESP-01 · chat et Header | Réussi | A04 non reproduite sur les huit formats et les largeurs complémentaires. Détails ci-dessous. |
| RESP-01 · document entier | Échoué | A03 préexistante. Courriel de Contact, 358 px de document à 320. Aucun rognage ajouté. |
| VIS-01 · reprise | Réussi | Comparaison avec P03 et L01, deux thèmes, Header, Hero, sections voisines et parcours du chat. Rendus locaux validés en 05.1. |
| A11Y-01 · L-IA | Réussi | Arbre anglais, dialogue nommé, focus interne, clavier, contrôle programmatique du fond, fermeture et restitution. Observations voisines ci-dessous. |
| A11Y-02 · L-IA | Réussi | Contrastes rendus du chat au-dessus des cibles mesurées. |
| A11Y-02 · sections voisines | Échoué | A06 préexistante, organisme de certification à 2,68 en clair. |
| A11Y-03 | Réussi | Nom net. Défilement de smooth à auto, transitions de 150 ms à zéro en réduction. |
| A11Y-04 · L-IA | Réussi | Zoom navigateur réel à 200 % dans chaque thème, navigation, téléchargement et chat. Cibles principales de 44 px minimum dans la matrice. |
| CHAT-01 | Réussi | Ouverture, trois fermetures, reprise du défilement et du brouillon. A04 et A08 corrigées dans les cas observés. |
| CHAT-02 · reprise | Réussi | A09 et A10 corrigées. Aucun contrôle du chat fermé accessible, une cible valide, fond inerte y compris par script. |
| CHAT-03 | Réussi | Même session et deux tours restitués une seule fois, transport simulé. |
| CHAT-04 | Réussi | Saisie, composition synthétique, deux modes d’envoi, exclusion mutuelle, flux progressif et Markdown. |
| CHAT-05 | Réussi | Quatre erreurs simulées, alertes entièrement visibles, envoi manuel possible, aucun doublon observé. |
| CHAT-06 · client | Réussi | Modal, initialOpen et embedded, lecture, longs messages, suivi, état accessible. |
| CHAT-06 · clavier virtuel sur téléphone | Bloqué | Aucun appareil mobile réel dans le protocole. La simulation tactile et le redimensionnement ne suffisent pas. |
| CHAT-03 à CHAT-05 · services réels | Bloqué | Hors autorisation. Aucune conclusion sur Redis, le modèle, les outils, les quotas ou la persistance distante. |
| L01-R01 | Réussi | Deux témoins et quatorze activations, puis deux parcours complémentaires avec paramètres. Un document et un GET par parcours, zéro POST. |

### Parcours et mesures du chat

**CHAT-01 et CHAT-02.** Clic, Entrée et Espace dans la matrice. Croix,
clic extérieur dans la marge et Échap rendent tous le focus au bouton d’origine.
Le document défile de nouveau de 350 px. Avec clic par coordonnées ou ouverture
clavier à `/#projects`, position maintenue avant, pendant et après à 390, 1024
et 1440 (6 500, 3 482 et 3 436 px). Un clic automatisé ayant recentré la
page à 6 078 px à 390, contrôle refait directement aux coordonnées du bouton.

À 320, 390 et 1440 dans les deux thèmes, 32, 32 et 37 arrêts dans chaque sens
panneau fermé. Aucun arrêt dans le portail masqué. Une seule cible de
`aria-controls` ouverte ou fermée après hydratation, `aria-expanded` synchronisé.
Ouvert, dialogue « Portfolio assistant », champ au focus à vide, croix au
toucher simulé, pendant le chargement ou avec historique. Treize Tab puis
treize Maj + Tab restent dans le dialogue. Navigation absente de l’arbre,
tentative de focus externe refusée. À la fermeture, le champ disparaît de
l’arbre accessible. En remontant la page au clavier, le bord supérieur
d’un lien de Certifications à 320 et de Projects à 1440 se situe à 59,78 et
71,75 px pour des Headers de 60 et 72 px. Écart inférieur à 0,3 px,
sans contrôle masqué constaté. Origine de cet arrondi indéterminée.

**CHAT-03 et CHAT-04.** À 360 × 800 dans chaque thème, GET initial retenu
puis libéré avec une liste vide. Les deux exemples remplissent le champ et
lui rendent le focus sans POST. Vide et espaces refusés, 1 001 caractères
ramenés à 1 000. Maj + Entrée insère une ligne. Les événements synthétiques
avec `isComposing` et code 229 ne déclenchent rien. Entrée puis bouton
produisent chacun un POST avec uniquement `sessionId` et `question`.
Identifiant comparé en mémoire avec `portfolio-chat-session-id` dans
`sessionStorage` et les GET. Pendant la réponse, lecture seule pour conserver
le focus, bouton désactivé, Entrée et soumission forcée sans POST supplémentaire.

Flux local UI Message Stream v1, `text/event-stream`, événements start,
text-start, deux text-delta espacés de 1,2 s, text-end, finish et [DONE].
Gras visible avant la fin. Fermeture pendant le premier flux, réouverture
avec réponse complète, champ vide et réutilisable. Trois éléments de liste,
lien, paragraphes, code en ligne et bloc rendus. Rechargement du même onglet
avec quatre messages fictifs, deux réponses sans doublon, deux documents,
deux GET et deux POST au total. Ce scénario vérifie la continuité du client.

**CHAT-05.** GET 503, POST 400, POST 429 et coupure réseau simulée donnent
quatre textes distincts avec `role="alert"` près du champ. Après 503, envoi
réussi. Pour les trois échecs de POST avant réponse, suppression du dernier
message utilisateur provisoire par `setMessages`, texte rendu à la saisie.
Fermeture et réouverture sans nouvelle tentative. Au renvoi explicite,
`clearError` puis `sendMessage` donnent une seule question et une réponse.
Deux refus 429 consécutifs, puis succès à la troisième action manuelle avec
1 000 caractères, également vérifiés en tactile simulé. Pas de délai client,
de modification des quotas ni de preuve d’idempotence côté serveur.

**CHAT-06.** À 390 × 844, test de charge avec question de 940 caractères,
lien très long, chaîne continue et bloc de code. Fil de 4 403 px pour 637
visibles, largeur 372 / 372, distance au bas de zéro après restauration.
En cours de flux, lecture à 150 px maintenue, « Jump to latest » rejoint
la fin et cible le fil. Position de 500 px préservée après réouverture.
En bas, sept relevés espacés de 450 ms restent à moins de 1 px de la fin
jusqu’à 6 986 px. À 360 × 400 simulé, champ de y=332,78 à 376,78 et fil
de 344 / 344 px. La zone de statut change trois fois, « Sending question… »,
« Writing answer… » puis « Answer available. ». Les fragments du fil ne
sont pas dans la région dynamique. Lecture vocale humaine non exécutée.

Dans le montage intégré à 390, historique long en bas, navigation depuis
et vers les deux témoins sans piège ni dialogue, un envoi et une réponse
supplémentaire. À 360, `initialOpen` ouvre et cible le dialogue dès le départ,
Échap rend le focus. Les deux montages ont été rejoués en clair et sombre.
Un premier GET restait suspendu au rechargement dans le banc d’essai et
un sélecteur de code rencontrait deux blocs après réutilisation du flux.
Scénarios écartés puis réussis après réinitialisation des simulations.

### Écrans, contrastes et non-régression

Chromium en-US, zoom 100 %, DPR 1, thèmes système vérifiés par le style
calculé. Images décodées, polices prêtes, hydratation et GET stabilisés puis
350 ms. Mesures communes aux deux thèmes en px CSS. Une ligne par hauteur.

| Format | Premier écran | Lanceur | Bas du CTA projets | Pas de balayage par thème |
| --- | --- | --- | ---: | ---: |
| 320 × 568 | [Clair](captures/L-IA/working-01/320x568-light-hero.png) · [Sombre](captures/L-IA/working-01/320x568-dark-hero.png) | Header 44 × 44 | 434,41 | 342 |
| 360 × 740 | [Clair](captures/L-IA/working-01/360x740-light-hero.png) · [Sombre](captures/L-IA/working-01/360x740-dark-hero.png) | Header 104 × 44 | 443,72 | 319 |
| 360 × 800 | [Clair](captures/L-IA/working-01/360x800-light-hero.png) · [Sombre](captures/L-IA/working-01/360x800-dark-hero.png) | Header 104 × 44 | 443,72 | 318 |
| 390 × 844 | [Clair](captures/L-IA/working-01/390x844-light-hero.png) · [Sombre](captures/L-IA/working-01/390x844-dark-hero.png) | Header 104 × 44 | 450,66 | 301 |
| 768 × 1024 | [Clair](captures/L-IA/working-01/768x1024-light-hero.png) · [Sombre](captures/L-IA/working-01/768x1024-dark-hero.png) | Header 44 × 44 | 447,75 | 210 |
| 1024 × 768 | [Clair](captures/L-IA/working-01/1024x768-light-hero.png) · [Sombre](captures/L-IA/working-01/1024x768-dark-hero.png) | Header 104 × 44 | 562,52 | 154 |
| 1440 × 900 | [Clair](captures/L-IA/working-01/1440x900-light-hero.png) · [Sombre](captures/L-IA/working-01/1440x900-dark-hero.png) | Marge 104 × 48 | 572,69 | 148 |
| 1920 × 1080 | [Clair](captures/L-IA/working-01/1920x1080-light-hero.png) · [Sombre](captures/L-IA/working-01/1920x1080-dark-hero.png) | Marge 104 × 48 | 572,69 | 144 |

**RESP-01.** Parcours par pas de 40 px jusqu’au Footer avec contrôle du
centre du bouton. Pour les positions flottantes, projection des rectangles
des fragments de texte, images, SVG et liens sur toute la course verticale.
Aucune intersection dans cette colonne. En mode Header, contrôle des boîtes
de la signature, des liens, du menu et du lanceur. Le Header reste à 60 px
puis 72 px dès 768. Vérification géométrique à 41 largeurs supplémentaires
par thème entre 319 et 1680 px, dont 351/352/353, 767/768/769, 879/880/881,
1279/1280/1281 et 1407/1408/1409. Balayage repris de part et d’autre des
quatre dernières bascules. Aucun excès mesuré dans le fil. Le document a
la largeur du viewport dans la matrice sauf à 320.

**A11Y-02.** À 390, couleurs calculées de Chromium, conversion canvas sRGB
et luminance relative selon P03, hors anticrénelage. Les fonds mesurés du
panneau sont opaques. Pour le focus de saisie, prendre le fond extérieur
de la zone de composition. Les filets décoratifs ne délimitent pas le champ.

| Paire mesurée | Clair | Sombre |
| --- | ---: | ---: |
| Titre, croix, réponse et saisie sur surface | 14,55 | 16,50 |
| Texte d’introduction, indication et bord au repos | 5,88 | 9,33 |
| Exemples et code sur surface secondaire | 12,54 | 13,25 |
| Icône des exemples | 4,73 | 7,07 |
| Texte du lanceur, question, envoi actif et lien sur surface | 5,49 | 8,80 |
| Icône d’envoi désactivée | 5,06 | 7,49 |
| Aide, alerte sur toile | 5,52 / 6,66 | 9,33 / 9,49 |
| Focus pétrole sur toile | 5,16 | 8,80 |
| Signature et Work | 13,67 / 5,16 | 16,50 / 8,80 |

**A11Y-03 et A11Y-04.** Mouvement réduit activé avant navigation dans la
matrice, comparaison en mode normal puis bascule à chaud à 390. Le h1 reste
opaque sans flou. Le lanceur, la fermeture, les deux exemples, la saisie
et l’envoi atteignent au moins 44 × 44. Profils du Footer inchangés, sous
cette cible en P03. Zoom réel dans un profil Chromium temporaire par
`chrome.tabs.setZoom`, `getZoom` à 2 et CDP. De 1418 × 802 à 709 × 401 CSS,
DPR 2. Document de 709 px, navigation, h2 Contact à y=119,75, téléchargement
local identique par SHA-256, envoi, fin de réponse, Échap et retour au lanceur.
Les actions du Hero nécessitent le défilement. L’aide raccourcis disparaît
sous 512 px de haut pour préserver la saisie.

**L01 et L01-R01.** À 320 clair, 390 sombre et 1440 clair, six ancres par
clic, Entrée et navigation au fragment sur le même document. Dix-huit
accès directs à froid en contexte vierge réussis également. Cibles à moins
de 1 px du Header. Les deux liens du Hero poursuivent la tabulation dans la
section choisie. Menu ouvert par Espace et Entrée, Échap restitue le focus,
Work le conserve à 767 → 768 → 767. Champ et brouillon conservés pendant
les changements de largeur de 767 à 1440 puis 320. Le CTA projets, le nom
et le portrait restent au premier écran. Les positions des projets et du
CTA sont celles de [L01](#l01).

Protocole [L01.1](#l011) à 390 sombre et 1440 clair. Témoin, racine défilée,
lien du Hero, accès initial à `/#projects`, clic et Entrée, puis Hero au clic
en mouvement normal. Focus sur la signature, menu refermé, retour à `/` et
y=0, brouillon conservé. Origine temporelle inchangée. Précédent retrouve
`/#projects` à y=6 500 et 3 436, Suivant restaure la racine. Même résultat
depuis `/?qa=1` puis lien Projects, signature et Précédent vers
`/?qa=1#projects` (OBS-02). URL navigateur vérifiée, valeurs internes du
routeur non instrumentées. Séparateurs vides d’OBS-01 non vérifiés.

### Revue visuelle de working-01

| Comparaison | Avant | Après |
| --- | --- | --- |
| Accueil clair à 390 | [P03](captures/P03/d613cd3/390x844-light-chat.png) · [L01](captures/L01/working-02/390x844-light-chat.png) | [L-IA](captures/L-IA/working-01/390x844-light-chat.png) |
| Accueil sombre à 390 | [P03](captures/P03/d613cd3/390x844-dark-chat.png) · [L01](captures/L01/working-02/390x844-dark-chat.png) | [L-IA](captures/L-IA/working-01/390x844-dark-chat.png) |
| Copyright à 390 | [P03](captures/P03/d613cd3/390x844-light-footer.png) | [Clair](captures/L-IA/working-01/390x844-light-footer.png) · [Sombre](captures/L-IA/working-01/390x844-dark-footer.png) |
| Contact à 320 | [P03](captures/P03/d613cd3/320x568-light-contact.png) · [L01](captures/L01/working-02/320x568-light-contact.png) | [Clair](captures/L-IA/working-01/320x568-light-contact.png) · [Sombre](captures/L-IA/working-01/320x568-dark-contact.png) |
| Premier écran à 1440 | [P03](captures/P03/d613cd3/1440x900-light-hero.png) · [L01](captures/L01/working-02/1440x900-light-hero.png) | [Clair](captures/L-IA/working-01/1440x900-light-hero.png) · [Sombre](captures/L-IA/working-01/1440x900-dark-hero.png) |
| Refus 429, question fictive différente | [P03](captures/P03/d613cd3/360x800-dark-mock-429.png) | [Clair](captures/L-IA/working-01/360x800-light-mock-429.png) · [Sombre](captures/L-IA/working-01/360x800-dark-mock-429.png) |

En clair, l’accueil vide de P03 et de L01 retrouve un titre lisible et une
sortie identifiable. Le panneau de 464 px à 1440 laisse voir l’auteur.
L’accueil conserve une grande plage libre sur les écrans hauts. Les deux
exemples restent groupés et la saisie demeure au même endroit d’un état
à l’autre. À 320, l’icône seule demande davantage d’interprétation.
L’autre compromis est la faible marge de clic extérieur sur téléphone,
compensée par la croix de 44 px. LinkedIn et le copyright sont dégagés.
Le défaut de largeur du courriel reste distinct. Sur les 16 premières vues,
comparaison RGB avec L01 working-02 de y=72 à hauteur moins 120 px,
hors Header et ancienne zone flottante. Aucune différence dans ce rectangle.

| Vues complémentaires | Preuves |
| --- | --- |
| Accueil 320 | [Clair](captures/L-IA/working-01/320x568-light-chat.png) · [Sombre](captures/L-IA/working-01/320x568-dark-chat.png) |
| Accueil 768 | [Clair](captures/L-IA/working-01/768x1024-light-chat.png) · [Sombre](captures/L-IA/working-01/768x1024-dark-chat.png) |
| Accueil 1440 | [Clair](captures/L-IA/working-01/1440x900-light-chat.png) · [Sombre](captures/L-IA/working-01/1440x900-dark-chat.png) |
| Conversation et brouillon | [Clair](captures/L-IA/working-01/1440x900-light-conversation.png) · [Sombre](captures/L-IA/working-01/1440x900-dark-conversation.png) |
| Chargement | [Clair](captures/L-IA/working-01/360x800-light-loading.png) · [Sombre](captures/L-IA/working-01/360x800-dark-loading.png) |
| Streaming | [Clair](captures/L-IA/working-01/360x800-light-stream.png) · [Sombre](captures/L-IA/working-01/360x800-dark-stream.png) |
| Historique indisponible | [Clair](captures/L-IA/working-01/360x800-light-mock-503.png) · [Sombre](captures/L-IA/working-01/360x800-dark-mock-503.png) |
| Refus 400 | [Clair](captures/L-IA/working-01/360x800-light-mock-400.png) · [Sombre](captures/L-IA/working-01/360x800-dark-mock-400.png) |
| Réseau | [Clair](captures/L-IA/working-01/360x800-light-mock-offline.png) · [Sombre](captures/L-IA/working-01/360x800-dark-mock-offline.png) |
| Lecture et retour au dernier message | [Clair](captures/L-IA/working-01/390x844-light-jump.png) · [Sombre](captures/L-IA/working-01/390x844-dark-jump.png) |
| Markdown et chaînes de test | [Clair](captures/L-IA/working-01/390x844-light-long.png) · [Sombre](captures/L-IA/working-01/390x844-dark-long.png) |
| Variante intégrée temporaire | [Clair](captures/L-IA/working-01/390x844-light-embedded.png) · [Sombre](captures/L-IA/working-01/390x844-dark-embedded.png) |
| Focus du lanceur mobile | [Clair](captures/L-IA/working-01/390x844-light-focus-launcher.png) · [Sombre](captures/L-IA/working-01/390x844-dark-focus-launcher.png) |
| Focus du lanceur desktop | [Clair](captures/L-IA/working-01/1440x900-light-focus-launcher.png) · [Sombre](captures/L-IA/working-01/1440x900-dark-focus-launcher.png) |
| Focus de fermeture | [Clair](captures/L-IA/working-01/390x844-light-focus-close.png) · [Sombre](captures/L-IA/working-01/390x844-dark-focus-close.png) |
| Zoom du Hero | [Clair](captures/L-IA/working-01/709x401-light-zoom200-hero.png) · [Sombre](captures/L-IA/working-01/709x401-dark-zoom200-hero.png) |
| Zoom du chat | [Clair](captures/L-IA/working-01/709x401-light-zoom200-chat.png) · [Sombre](captures/L-IA/working-01/709x401-dark-zoom200-chat.png) |
| Page entière mobile | [Clair](captures/L-IA/working-01/390x844-light-full.png) · [Sombre](captures/L-IA/working-01/390x844-dark-full.png) |
| Page entière desktop | [Clair](captures/L-IA/working-01/1440x900-light-full.png) · [Sombre](captures/L-IA/working-01/1440x900-dark-full.png) |
| Menu | [320](captures/L-IA/working-01/320x568-light-menu.png) · [390](captures/L-IA/working-01/390x844-dark-menu.png) |
| Projects | [320](captures/L-IA/working-01/320x568-light-projects.png) · [390](captures/L-IA/working-01/390x844-dark-projects.png) · [1440](captures/L-IA/working-01/1440x900-light-projects.png) |

[67 PNG](captures/L-IA/working-01/) non retouchés, 5 947 357 octets.
Dimensions, décodage, empreintes distinctes et contenu visuel vérifiés.
Aucun test de production, de Preview, de lecteur d’écran humain, de clavier
IME matériel ou d’autre moteur. Ces résultats ne valent pas certification.

**Validation humaine du 16 décembre 2026.** Après lecture du rapport de 05.1,
Noureddine a validé working-01. Les quatre empreintes applicatives, le nombre
et le volume des captures concordent avec le relevé ci-dessus. Les limites et
statuts des contrôles restent inchangés. La revue indépendante 05.2 a ensuite
conduit aux [corrections de 05.3](#lia-053).

## LIA-053

**16–17 décembre 2026 · Corrections ciblées · working-02 local.** La revue
indépendante 05.2 a demandé des corrections après la validation humaine de
[working-01](#l-ia). Les résultats de 05.1 restent attachés à leurs scénarios.

**Validation humaine du 17 décembre 2026.** Noureddine a validé les changements
de la conversation 05.3 et working-02 en local. Les préfixes SHA-256 des quatre
fichiers applicatifs et le volume des 13 captures correspondent au relevé
ci-dessous. Les résultats et limites des contrôles restent inchangés.

**Clôture locale du 17 décembre 2026.** À la demande de Noureddine, L-IA
est clôturé sur cette version sans contre-revue indépendante après 05.3.
La clôture est documentaire. Les tests et le build de 05.3 n’ont pas été
relancés. Le lint (T02), le clavier virtuel sur téléphone et les services
réels restent bloqués. A03 et A06 restent à traiter dans les lots concernés.
Aucun commit, push ou contrôle de Preview pour L-IA à cette étape.

### Référence et isolation

- Branche `feat/portfolio-redesign`, HEAD `68c1cf18ba4c5397a26a12f55c05f9748b9b0062`.
  Reproduction le 16 sur le travail local de 05.1, reprise et contrôles finaux
  le 17 après interruption. Dates UTC, fuseau de travail Africa/Casablanca.
  Windows 10, Node 24.14.0, pnpm 10.34.5, Next 16.2.6, Playwright Python
  1.62.0 et Chromium 151.0.7922.34 sans interface, en-US, DPR 1 hors zoom.
- Archive sélective du HEAD hors dépôt, superposition de la page, du Header
  et des deux fichiers du chat. SHA-256 avant → après, préfixes contrôlés
  dans le dépôt et la copie. Page `f3ad08cb163b` et Header `516b40f9988c`
  inchangés, TSX du chat `9971a1b385b2` → `ed3a9cde86e0`, CSS
  `27745d698ee4` → `271918ed046c`.
- Dépendances copiées, 2 408 jonctions internes vérifiées. Aucun fichier
  d’environnement réel, cache Next initial, `app/chat` ni test ignoré du
  retriever. Découverte et mocks des onze suites relus. Environnement enfant
  limité, pnpm hors ligne depuis le cache existant, télémétrie Next désactivée,
  garde sur les connexions TCP Node et paramètres fictifs de [P03](#p03)
  uniquement au build. Aucun changement de configuration du projet.
- HTML prérendu et ressources locales du build, sans serveur Next. Contextes
  neufs, interception avant navigation, service workers du site bloqués,
  Analytics neutralisé, refus par défaut. GET simulé, POST intercepté avec
  refus contrôlé ou flux SSE fictif UI Message Stream v1 en boucle locale.
  Seul autre fichier servi par le serveur de test, le PDF public pour le zoom.
  Comparaison des sessions en mémoire, aucun identifiant consigné.
- Origines `http://127.0.0.1:<port>/`. Avant sur 18573, 18583 et 18586,
  après sur 18574 (reproductions), 18576 (L01), 18577 (petites hauteurs),
  18578 (matrice), 18579 (échanges), 18580 et 18582 (clavier), 18581 (zoom),
  18584 (rendus), 18585, 18587 et 18588 (compléments). Build supplémentaire
  pour `http://127.0.0.1:18575/embedded` et `/initial` entre deux boutons
  témoins. Montages uniquement dans la copie temporaire.

### Reproductions et reprises

Les scénarios ci-dessous ont été rejoués sur les deux versions, avec messages
fictifs. La qualification historique par rapport au composant de HEAD vient
du rapport 05.2. Le comparatif exécuté ici porte sur les deux états locaux.

| ID | 16 décembre · working-01 | 17 décembre · working-02 |
| --- | --- | --- |
| LIA-R01 · CHAT-05 | Échoué. Après `start` puis `text-start`, `tool-input-start` ou `reasoning-start` puis `error`, champ vide, question toujours dans le fil. Même défaut avec un fragment d’espaces. Après réouverture et renvoi, deux questions et une réponse. | Réussi. Dans chaque cas, historique antérieur intact, brouillon restauré, question provisoire retirée et une seule question après le second POST manuel. |
| LIA-R01 · CHAT-04 | Échoué. Après début d’outil, entrée, résultat et fin normale sans texte, le statut annonçait « Answer available. ». | Réussi. Alerte « No answer received. Please try again. », statut vide. Aucune annonce de disponibilité dans les mutations relevées avant le renvoi réussi. |
| LIA-R02 · CHAT-02 | Échoué. Deux Maj + Tab après le premier fragment ciblent Guide A dans une ancienne réponse. Au fragment suivant, nœud détaché, focus sur le dialogue, puis Tab sur la fermeture. | Réussi. Même nœud connecté et actif après deux fragments supplémentaires et la fin. Tab atteint Guide B. Le lien déjà formé dans la réponse en cours conserve aussi le focus lors d’un ajout de texte. |
| LIA-R03 · CHAT-06 | Échoué en simulation. À 320 px visuels, le fil disparaît. Avec le retour affiché, saisie et envoi descendent à y=344,19. | Réussi en simulation. À la même hauteur avec retour, fil de 76 px et bas des deux contrôles à y=296,78. Voir les mesures ci-dessous. |
| LIA-R04 | Échoué. Un fragment suivi de `error` reste lisible, mais son interruption devient indiscernable après une autre question. Le message attribuait toute erreur à la connexion. | Réussi. Indication « Incomplete answer » dans la réponse et l’arbre accessible après un nouvel échange et réouverture. Alerte générique d’interruption. |
| OBS-02 de L-IA | Échoué. Deux liens avec `href=""` pour une destination filtrée et une destination vide. | Réussi. Deux libellés simples. Seul le lien HTTPS reste interactif avec `_blank` et `noopener noreferrer`. HTML ignoré, image remplacée par son alternative, h1 Markdown ramené à h3. |

Dans le SDK installé, le début de texte et le début d’outil écrivent déjà
un assistant. D’où le choix de mémoriser le début du tour et le brouillon,
puis de rapprocher l’identifiant de fin du SDK du dernier message rendu.
**Essai intermédiaire échoué** avec un test sur le texte brut seul. HTML
filtré, image sans alternative et définition de lien seule ne donnaient
aucun texte lisible. **Reprise réussie** avec contrôle du texte du groupe
rendu avant annonce, y compris avec la modal fermée pendant la réponse.
Le nom accessible du groupe est séparé de son contenu. Une erreur avant
toute partie, après un résultat d’outil ou après HTML filtré restaure
également le brouillon. Un outil suivi de texte conserve la réponse.
Deux fins signalées `length` puis `error` avec texte laissent deux repères
distincts. Ceux-ci durent pendant le montage, sans persistance ajoutée.

**OBS-01 de L-IA.** Les composants Markdown sont déclarés une fois.
Le SDK remplace le tableau et conserve les références des anciens messages
lors des mises à jour du dernier. La mémorisation par message évite de
réinterpréter ces réponses stables. Identité DOM contrôlée, gain CPU non mesuré.

### Hauteur disponible et reprise manuelle

Mise en page 360 × 800, historique long, question de 1 000 caractères,
429 simulé. Faire varier uniquement `visualViewport.height` à échelle 1,
puis envoyer les événements de redimensionnement et de défilement.
Relever la hauteur du fil en px CSS. Sans retour, rejoindre d’abord le bas.
Avec « Jump to latest », remonter à 150 px avant l’envoi.

| Hauteur visuelle | Sans retour avant → après | Avec retour avant → après | Hauteur finale du champ |
| --- | ---: | ---: | ---: |
| 400 | 50,28 → 184 | 0 → 132 | 68 |
| 360 | 10,28 → 144 | 0 → 92 | 68 |
| 320 | 0 → 128 | 0 → 76 | 44 |
| 280 | Non relevé → 88 | 0 → 88 | 44 |
| 240 | Non relevé → 48 | 0 → 48 | 44 |

À 320 px avec décalage visuel de 60 px, bas du champ à 356,78 pour une
limite de 380. Le redimensionnement complet à 360 × 320 avec retour donnait
33,20 px de fil avant, 76 après. Vérifications aussi à 450, 520, 600 et
800 px visuels. Le panneau détermine ses propres seuils. Les raccourcis
disparaissent sous 32 rem de hauteur interne. Le champ compact accueille
trois, deux ou une ligne, puis défile. Sous 18 rem, la flèche de retour
garde son nom accessible et sa cible de 44 × 44 près de la fermeture.
L’en-tête et la saisie restent en place, la position de 150 px est conservée.

À 320, 360 et 390 px de large, émulation tactile, hauteurs 400, 360, 320,
300, 280 et 240 px. Minimum observé de 46,8 px pour le fil à 390 × 240,
sans excès horizontal. Deux 429 manuels, fermeture et réouverture avec
le même brouillon, succès à la troisième action, trois POST et une question
dans le fil. Aucun renvoi automatique. Le retour rejoint le bas et cible le fil.
Le test avec hauteur déjà réduite avant l’envoi inclut aussi une modification
de la question avant renvoi.

**Curseur après 429.** Échec complémentaire sur les deux premières versions
testées. Le navigateur affichait le début du brouillon avec le curseur à
l’index 1 000. Ctrl + Fin ne déplaçait pas le curseur déjà en fin de texte.
La reprise positionne le curseur au début d’un brouillon restauré qui déborde,
sans le repositionner à chaque frappe. À 800, 320 et 240 px
visuels, index 0 puis 1 000 par Ctrl + Fin, déplacement par flèche et
suppression vérifiés. Le défilement interne atteint 766 px à 240 et 320.

### Journal du 17 décembre 2026 · L-IA working-02

| Contrôle | Statut | Résultat et portée |
| --- | --- | --- |
| GIT-01 | Réussi | Branche et HEAD inchangés, index vide. Diff suivi et indexé, ajouts et deux contrôles de blancs vérifiés. Avertissements de conversion LF vers CRLF. Page, Header, DESIGN, lockfile, `next-env.d.ts`, `tsconfig.tsbuildinfo` et les 172 anciens PNG inchangés par rapport à l’entrée en 05.3. |
| RUN-01 | Réussi | `pnpm test`, sortie 0. Vitest 2,91 s, 11/11 suites, 74/74 tests, aucun ignoré. Couverture des outils, distincte des contrôles navigateur. |
| RUN-02 | Réussi | `pnpm exec tsc --noEmit --incremental false`, sortie 0 après build, 7,99 s, aucun diagnostic. |
| RUN-03 | Réussi | `pnpm build`, sortie 0, 16,16 s, 4/4 pages. Statiques `/` et `/_not-found`, dynamique `/api/chat`. Typage sauté par Next (T01). Build supplémentaire des montages temporaires réussi, 6/6. |
| RUN-04 | Bloqué | T02 préexistant. ESLint absent du PATH, des binaires locaux et des dépendances directes, aucune configuration dédiée suivie. Lint non lancé. |
| RUN-05 | Réussi | Aucun incident inattendu de console, d’hydratation, de ressource ou de réseau sur les reprises finales. Échecs HTTP et réseau provoqués isolés. |
| CHAT-01 | Réussi | Deux thèmes, clic, Entrée et Espace. Fermetures par Échap, croix, clic extérieur. Focus au lanceur, brouillon conservé et défilement de page de nouveau possible. |
| CHAT-02 et A11Y-01 | Réussi | Langue anglaise, main, navigation Main et dialogue nommé. Cible ARIA unique, état synchronisé. Focus sur saisie à vide, fermeture pendant chargement ou au toucher simulé. Test programmatique de la signature refusé sur l’accueil. Voir R02. |
| CHAT-03 | Réussi | Même session en mémoire entre stockage de l’onglet, GET et POST. Deux envois, fermeture pendant le flux, recharge du même onglet, deux documents, deux GET, deux POST. Quatre messages simulés restaurés sans duplication. |
| CHAT-04 | Réussi | Deux exemples sans envoi. Vide et espaces refusés, 1 001 caractères réduits à 1 000. Maj + Entrée, composition synthétique et code 229 vérifiés. Entrée et bouton, corps limité à `sessionId` et `question`. Lecture seule pendant le flux, soumission forcée et Entrée supplémentaires sans POST. Gras avant la fin, liste, lien et code rendus. |
| CHAT-05 | Réussi | GET 503 puis envoi possible, POST 400 et 429, coupure simulée avant réponse. Quatre alertes distinctes. Brouillon restitué avec ses espaces périphériques, POST toujours normalisé. Reprises R01, R03 et R04 ci-dessus. |
| CHAT-06 · client | Réussi | Modal, ouverture initiale et variante intégrée dans les deux thèmes. En intégré, trois Tab entre témoins et trois Maj + Tab au retour, sans dialogue. Erreur d’outil puis envoi réussi. Long historique en bas, position préservée après réouverture à 500 px et en cours de flux à 150 px. Après retour volontaire, sept relevés à 450 ms, distance au bas nulle par thème. |
| RESP-01 et VIS-01 · L-IA | Réussi | Huit formats dans les deux thèmes et 41 largeurs de 319 à 1 680 px pour les seuils du lanceur. Balayage par pas de 40 px jusqu’au Footer, centre du lanceur accessible. Aucune largeur excédentaire du fil mesurée. |
| A11Y-02 · L-IA | Réussi | Contrastes calculés sur fonds rendus selon P03. En clair et sombre, respectivement 14,55 et 16,50 pour texte de saisie et croix, 5,88 et 9,33 pour le repère de réponse interrompue, 6,66 et 9,49 pour l’alerte, 5,16 et 8,80 pour le focus du champ. |
| A11Y-03 | Réussi | h1 net, transitions du panneau de 150 ms à 0, défilement de smooth à auto avec réduction. Bascule de thème vérifiée. |
| A11Y-04 · L-IA | Réussi | Zoom réel à 200 % par `chrome.tabs.setZoom` dans deux profils éphémères. `getZoom` et CDP confirment 709 × 401 CSS à DPR 2 depuis 1 418 × 802. Menu, Contact, PDF local identique par SHA-256, échange, Échap et restitution. Cibles principales ≥ 44 × 44 dans la matrice. |
| RESP-01 et A11Y-02 · page | Échoué | A03 et A06 préexistantes. Contact seul en excès de largeur à 320 (358 / 320). Organisme de certification à 2,68 en clair, 8,35 en sombre. Hors correctifs. |
| CHAT-06 · clavier virtuel sur téléphone | Bloqué | Aucun téléphone disponible. Le changement de hauteur visuelle et le toucher sont simulés. |
| CHAT-03 à CHAT-05 · services | Bloqué | Hors autorisation. Aucune conclusion sur persistance, idempotence serveur, outils, modèle ou quotas réels. |
| Autres contextes | Non exécuté | Lecteur d’écran humain, IME matériel, autres moteurs, Preview, production et profilage CPU. Ces contrôles locaux ne constituent pas une certification. |

**Clavier et observation OBS-03 de L-IA.** À 320, 390 et 1 440 dans chaque
thème, 32, 32 et 37 arrêts par sens, aucun contrôle fermé atteint. Ouvert,
treize Tab puis treize Maj + Tab restent confinés après stabilisation.
Un premier test instantané a échoué lors du bouclage. L’instrumentation
des événements a isolé le relais interne `data-base-ui-focus-guard`.
À 85 ms, le contrôle actif est dans le dialogue à chaque étape. En revanche,
dans le montage temporaire initialement ouvert **sans** ancêtre `main`,
un appel programmatique peut cibler le témoin extérieur dans les deux thèmes.
Limite reproduite hors de la structure de l’accueil, laissée en observation.

**Instrumentation.** Au premier essai hors ligne, Corepack ne trouvait pas
le cache depuis le profil vierge. Reprise avec le cache local existant.
Après une erreur d’affichage Unicode du banc de test, build relancé en UTF-8.
Les premiers relevés de contraste ont déclenché des avertissements du canvas
de mesure. Les reprises avec `willReadFrequently` ne les reproduisent plus.
Le statut observé pendant une réponse lisible passe de « Sending question… »
à « Writing answer… » puis « Answer available. ». Les fragments restent hors
de la région dynamique. Ce relevé porte sur le DOM.

**L01 et L01-R01 · Réussi.** Les 16 premiers écrans fermés sont identiques
en RGB à working-01 de L-IA. CTA projets à y=434,41 au bord inférieur à 320.
Pour l’accueil du chat ouvert par Entrée, comparaison directe des deux builds
à 320, 390, 768 et 1 440 dans chaque thème. Géométrie identique, 57 à 95 pixels
différents par écran, écart maximal de 6 sur 255 par composante, sans changement
de composition perceptible. À 320 clair, 390 sombre et 1 440 clair, six ancres
par clic, Entrée et accès direct à froid, écart maximal de 0,47 px au Header.
Work garde le focus à 767 → 768 → 767 puis Échap le rend au menu.

[Protocole L01.1](#l011) rejoué à 390 sombre et 1 440 clair. Deux témoins,
14/14 activations réussies, deux parcours supplémentaires avec `?qa=1`.
Un document, origine temporelle inchangée, un GET, aucun POST par parcours.
Brouillon conservé, retour à `/` et y=0, menu fermé et signature ciblée.
Précédent retrouve Projects à y=6 500 et 3 436, Suivant revient en haut.
Paramètres internes du routeur non instrumentés.

### Preuves de L-IA working-02

[13 PNG](captures/L-IA/working-02/), 301 195 octets. Les cinq fichiers
`before-` proviennent de la reproduction locale de working-01. Les huit
autres concordent par SHA-256 avec les rendus du build final. Décodage,
dimensions, empreintes distinctes et revue visuelle contrôlés. Les noms
`vv` indiquent la hauteur de la zone capturée directement dans la fenêtre
360 × 800. Les vues de focus complètent les mesures du nœud actif.

| Situation | Avant | Après |
| --- | --- | --- |
| Erreur après début d’outil | [Question dans le fil](captures/L-IA/working-02/before-360x800-light-tool-error.png) | [Brouillon restauré](captures/L-IA/working-02/360x800-light-tool-error.png) |
| Lien pendant le flux | [Focus sur le dialogue](captures/L-IA/working-02/before-390x844-dark-focus.png) | [Guide A ciblé](captures/L-IA/working-02/390x844-dark-focus.png) |
| 429 et retour, hauteur visuelle 400 | [Fil à zéro](captures/L-IA/working-02/before-360x800-light-vv400-429.png) | [Fil et champ](captures/L-IA/working-02/360x800-light-vv400-429.png) |
| 429 et retour, hauteur visuelle 320 | [Envoi coupé](captures/L-IA/working-02/before-360x800-light-vv320-429.png) | [Clair](captures/L-IA/working-02/360x800-light-vv320-429.png) · [Sombre](captures/L-IA/working-02/360x800-dark-vv320-429.png) |
| Hauteur visuelle 240 | — | [Retour compact](captures/L-IA/working-02/360x800-dark-vv240-429.png) |
| Réponse interrompue après un autre échange | [Sans repère](captures/L-IA/working-02/before-360x800-light-partial.png) | [Clair](captures/L-IA/working-02/360x800-light-partial.png) · [Autre échange en sombre](captures/L-IA/working-02/390x844-dark-partial.png) |

## L02

**17 décembre 2026 · Selected Work · working-01 local.** Sur
`feat/portfolio-redesign`, base `68c1cf18ba4c5397a26a12f55c05f9748b9b0062`
avec [L-IA working-02](#lia-053) non versionné. Le périmètre applicatif
de L02 couvre la page, Projects et les quatre liens rapides du Footer.

### WORK-02 · Contenu et sources

Le 17 décembre, Noureddine a choisi ReKrute en premier pour compléter
l’assistant déjà visible dans le Hero, puis le portfolio IA, Java et le
suivi sportif. Il confirme la réalisation des quatre projets et le statut
prévu de dbt. Le schéma des étapes de ReKrute est une liste HTML originale.
Pas de capture de produit tiers, de démo ajoutée ni de chiffre de performance.
Les quatre URL existantes ont répondu HTTP 200 sans authentification.

| Cas | Éléments vérifiés et limites |
| --- | --- |
| [ReKrute](https://github.com/noureddineFatimi/Rekrute-data-platform) | Arborescence `cff63c8`, DAG `rekrute_scraping.py` et services de collecte et de validation/chargement. Le schéma sépare la chaîne actuelle de la transformation dbt prévue. |
| [Portfolio IA](https://github.com/noureddineFatimi/noureddineFatimi.github.io) | [Contrat local](#contrat-du-chat-à-préserver), historique de l’onglet et envoi limité à la question et à l’identifiant. Aucune requête au service réel. |
| [Application Java](https://github.com/noureddineFatimi/Job-Listing-Management-Application) | Arborescence `483e776`, vues de recherche, graphiques et prédiction dans `src/main/java`. |
| [Suivi sportif](https://github.com/noureddineFatimi/Football-Tracker) | Arborescence `9d56d94`, détection et trajectoire dans `code/detect_with_trajectory.py`. |

Les arborescences publiques consultées via GitHub complètent les descriptions
confirmées par l’auteur. Les trois projets externes n’ont pas été exécutés.
L’ordre et le rôle sont confirmés. La formulation anglaise et le rendu
restent à valider avant clôture.

### WORK-01 · Mesures comparées

Au sommet, polices et images chargées, mesurer le haut de la section
`#projects` et de son premier h3 en px CSS. Comparer les deux builds locaux
et la référence P03. L’unité « écrans » correspond à la position de la
section divisée par la hauteur de la fenêtre, sans déduction du Header.

| Fenêtre | Écrans P03 → L02 | Section L-IA → L02 | Titre ReKrute L-IA → L02 |
| --- | ---: | ---: | ---: |
| 320 × 568 | 12,37 → 1,77 | 7 073 → 1 005,5 | 7 422 → 1 114,5 |
| 360 × 740 | 9,08 → 1,34 | 6 808 → 990,5 | 7 117 → 1 099,5 |
| 360 × 800 | 8,40 → 1,24 | 6 808 → 990,5 | 7 117 → 1 099,5 |
| 390 × 844 | 7,55 → 1,18 | 6 560,2 → 997,4 | 6 869,2 → 1 106,4 |
| 768 × 1024 | 4,35 → 1,07 | 4 904,8 → 1 094,5 | 5 157,8 → 1 239,5 |
| 1024 × 768 | 4,61 → 0,97 | 3 553,8 → 742,8 | 3 806,8 → 922,9 |
| 1440 × 900 | 3,85 → 0,83 | 3 508,3 → 742,8 | 3 761,3 → 922,9 |
| 1920 × 1080 | 3,21 → 0,69 | 3 508,3 → 742,8 | 3 761,3 → 922,9 |

Le schéma du Hero reste empilé sous 1 024 px. À 390, l’accès direct
« View selected work » permet de voir le premier cas et son lien sans autre
défilement. À 320, il faut encore défiler pour parcourir toutes les étapes.
À 1 440, le titre de la section apparaît au premier écran et le nom du
projet juste en dessous. La hauteur de Skills est inchangée, notamment
2 220 px à 390. Son traitement reste prévu en L04.

### Contrôles locaux de L02

Windows, 17 décembre 2026, Africa/Casablanca. Archive Git dans un dossier
temporaire, dépendances locales copiées. Premier chemin trop long pour
Windows, reprise dans un dossier plus court. Superposition des sources de
L-IA puis de L02. Pas de fichier d’environnement réel, de route locale
`app/chat` ou de test ignoré du retriever. Garde TCP Node, pnpm hors ligne,
paramètres fictifs de P03 au build. HTML prérendu et client hydraté sur
`http://127.0.0.1`, ports 18620 à 18623, 18554 et 18555. Interception avant
navigation, refus par défaut, Analytics neutralisé, GET et POST chat simulés.
Chromium 151.0.7922.34, Playwright 1.62.0, DPR 1 hors zoom.

| Critère | État | Vérification |
| --- | --- | --- |
| GIT-01 | Réussi | Index vide, HEAD stable, contrôles de blancs sans erreur, avertissements LF vers CRLF. SHA-256 locaux et copie concordants pour Page `f760739ca7fb`, Projects `ddc32a897660`, Footer `e0e0346d602a`. Header et chat conformes à 05.3. |
| RUN-01 | Réussi | `pnpm test`, 11 suites et 74 tests réussis, sortie 0. Suites d’outils, distinctes des essais UI. |
| RUN-02 | Réussi | `pnpm exec tsc --noEmit --incremental false`, sortie 0, 14,32 s. |
| RUN-03 | Réussi | `pnpm build`, Next 16.2.6, 17,59 s, 4/4 pages, sortie 0. Typage séparé (T01). |
| RUN-04 | Bloqué | T02. ESLint et sa configuration absents. |
| RUN-05 | Réussi | Aucun incident inattendu de console ou d’hydratation, deux refus 429 simulés intentionnels. |
| WORK-01 | Réussi | Ordre du DOM conforme, un h1, quatre h3 dans la section, mesures identiques dans les deux thèmes. Six ancres par clic, Entrée et ouverture directe à 320, 390 et 1 440. Quatre liens rapides également testés. |
| WORK-02 | Réussi sur le périmètre confirmé | Quatre articles dans l’ordre choisi, URL inchangées, noms de liens distincts. Mention de dbt au futur hors des étapes actuelles. Texte final soumis à relecture. |
| RESP-01 et VIS-01 | Réussi pour L02 | Huit formats dans les deux thèmes, 24 largeurs de 320 à 1 920 pour la section et le lanceur. Aucun excès horizontal de la section. Après revue, phrase dbt simplifiée et derniers liens alignés au large. Contrôles rejoués. |
| A11Y-01 et A11Y-02 | Réussi pour L02 | Arbre accessible de la section, Tab et Maj + Tab à 320, 390, 768 et 1 440. Liens visibles, hauteur ≥ 44 px. Contraste minimal du texte 5,06 en clair et 7,49 en sombre, focus 5,16 et 8,80. |
| A11Y-03 et A11Y-04 | Réussi pour L02 | Défilement normal et réduit, changement de thème. Zoom Chromium à 200 %, 709 × 401 CSS, DPR 2. Quatre liens au clavier, menu, téléchargement local du CV vérifié par empreinte, échange fictif et fermeture dans les deux thèmes. |
| L01-R01 et chat | Réussi sur les parcours rejoués | Signature, Précédent et Suivant, brouillon préservé, un seul GET par document. Bascule du menu, redimensionnement, restitution du focus, 429 et renvoi manuel avec réponse simulée. |
| RESP-01 et A11Y-02 hors L02 | Échoué | A03, Contact à 358 px pour 320 disponibles. A06, texte accentué à 2,68 en clair dans Experience et Certifications. À reprendre en L05, L03 et L04 respectivement. |

Pas de test sur téléphone physique, avec lecteur d’écran humain, autres
moteurs, services réels, Preview ou production. Pas de nouvelle vérification
exhaustive des variantes du chat.

### Preuves de L02

[30 PNG de working-01](captures/L02/working-01/), 2 309 899 octets, décodage
et dimensions vérifiés, 30 empreintes distinctes. Les vues « before »
montrent la version locale antérieure après le même clic dans le Hero.

| Format | Avant | Après | Section entière |
| --- | --- | --- | --- |
| 390 clair | [Avant](captures/L02/working-01/390x844-light-before.png) | [Après](captures/L02/working-01/390x844-light-work.png) | [Quatre cas](captures/L02/working-01/390x844-light-section.png) |
| 390 sombre | [Avant](captures/L02/working-01/390x844-dark-before.png) | [Après](captures/L02/working-01/390x844-dark-work.png) | [Quatre cas](captures/L02/working-01/390x844-dark-section.png) |
| 1440 clair | [Avant](captures/L02/working-01/1440x900-light-before.png) | [Après](captures/L02/working-01/1440x900-light-work.png) | [Quatre cas](captures/L02/working-01/1440x900-light-section.png) |
| 1440 sombre | [Avant](captures/L02/working-01/1440x900-dark-before.png) | [Après](captures/L02/working-01/1440x900-dark-work.png) | [Quatre cas](captures/L02/working-01/1440x900-dark-section.png) |
