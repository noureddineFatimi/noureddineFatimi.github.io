# Assurance qualité et registre des vérifications

[PLAN](PLAN.md) suit les lots. Ce fichier définit les contrôles et conserve
les résultats. Comparer au [BRIEF](BRIEF.md) pour les contenus et à
[DESIGN](DESIGN.md) pour les choix visuels. Appliquer [AGENTS](../../AGENTS.md).

## Références et résultats connus

| Repère | Donnée | Portée |
| --- | --- | --- |
| Audit 01 | [Production indiquée](https://noureddine-fatimi-github-io.vercel.app/) | Visite rapportée sur six formats connus. Date exacte, navigateur et SHA du déploiement inspecté à confirmer. Aucun résultat de compilation, lint ou test automatisé rapporté. |
| P02, 15 décembre 2026 | `feat/portfolio-redesign` à `83c974873353ff15e65b344509d027b53317e5af`, suivi local `origin/feat/portfolio-redesign` | Inspection statique seulement. Arbre initial propre. Aucun site visité, appel au chat, test applicatif ni capture. |
| Preview fournie | [Déploiement candidat](https://noureddine-fatimi-github-drlh8vlj6.vercel.app/) | URL non testée en P02. Vérifier le SHA réellement servi avant de l’utiliser. |
| P03 | Date, branche, SHA, état local, URL et identifiant de déploiement à renseigner | Référence technique et visuelle non établie. Ne pas déduire son contenu de la production ni du nom de branche. |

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
porte uniquement sur la documentation. Les contrôles applicatifs, mesures
visuelles et tests des services de l’assistant restent non exécutés.

| Date et contexte | Lot et version | ID | Statut | Observation, qualification et preuve |
| --- | --- | --- | --- | --- |
| 2026-12-15, lecture locale | P02, `83c9748` | DOC-01 | Réussi | Cinq documents relus, 43 liens relatifs résolus, 40 critères uniques couverts par le plan, intervalles inclus. Liens externes non visités. |
| 2026-12-15, lecture locale | P02, `83c9748` | DOC-02 | Réussi | Arbre initial propre. Seuls les cinq Markdown attendus apparaissent en `??`. Aucun diff suivi ou indexé, HEAD inchangé. |
| 2026-12-15, révision documentaire | P02, `83c9748` | DOC-01 | Réussi | 43 liens locaux vérifiés. Les 40 critères restent couverts par PLAN. Identifiants et dépendances conservés. Six formats historiques distingués des huit formats proposés pour P03. |
| 2026-12-15, révision documentaire | P02, `83c9748` | DOC-02 | Réussi | Comparaison avant et après revue des cinq fichiers non suivis. Seuls AGENTS, DESIGN, PLAN et QA ont changé. Empreinte SHA-256 de BRIEF et état Git inchangés. |
| 2026-12-16, contrôle local final | P02 et révision 02.1, base `83c9748` | DOC-01 | Réussi | Validation humaine définitive des cinq documents. Quatre ajustements vérifiés, 43 liens relatifs résolus, 40 critères uniques référencés dans PLAN. Les 10 anomalies, 7 décisions éditoriales et 7 tickets techniques sont conservés. |
| 2026-12-16, état initial avant indexation | P02 et révision 02.1, base `83c9748` | DOC-02 | Réussi | Branche `feat/portfolio-redesign`, suivi distant et destinations de lecture et d’écriture d’origin conformes. Cinq Markdown non suivis, index vide et aucun changement fonctionnel. P03 non commencée. |
