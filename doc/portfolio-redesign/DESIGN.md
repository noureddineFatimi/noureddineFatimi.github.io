# Direction artistique et spécifications UI

[BRIEF](BRIEF.md) fixe le parcours et les contenus à préserver. [PLAN](PLAN.md)
indique quand les traiter. Les seuils de contrôle font foi dans [QA](QA.md).

**Validé** — A+ « Engineering & Product Showcase ». Une identité humaine lisible,
des applications réelles, des choix techniques expliqués. Sobriété, précision,
qualité de finition, mobile conçu spécifiquement, deux thèmes et accessibilité.
Les projets suivent immédiatement le hero. Le chat reste transversal.

## Référence validée de L01

Le 16 décembre 2026, après la revue indépendante 04.3, Noureddine a validé
[working-02](captures/L01/working-02/). Cette décision couvre le Header et le
Hero dans les deux thèmes. Les [textes E02](PLAN.md#l01--fondations-header-et-hero)
et les [preuves locales](QA.md#l011) font référence pour ce périmètre.

- **Identité.** Garder le portrait circulaire près du nom, le h1 net dès le
  rendu initial, le métier et le résumé. Conserver la police système sans
  téléchargement. Segoe UI est le rendu observé sous Windows.
- **Composition.** Conteneur centré de 1 152 px maximum. Dès 1 024 px, répartir
  l’identité et le schéma sur sept et cinq colonnes. En dessous, placer le
  schéma après les profils. À 320 × 568, garder « View selected work » visible
  dès le premier écran, suivi de « Get in touch » et des profils.
- **Navigation.** Signature vers `/`, puis Work, About, Experience, Expertise,
  Certifications et Contact. Garder le menu compact sous 768 px, le focus
  visible et le décalage des ancres adapté au Header. La signature ramène en
  haut en préservant le brouillon sur l’accueil hydraté.
- **Assistant.** Garder le schéma statique « Personal AI Portfolio », le chemin
  direct et les branches facultatives CV et GitHub, avec explication textuelle
  de la réponse progressive. Aucun nouvel accès au chat ou au PDF dans L01.

Palette retenue dans `.portfolio-intro` pour le Header et le Hero.

| Rôle | Clair | Sombre |
| --- | --- | --- |
| Toile | `#F6F8FA` | `#101A24` |
| Encre | `#172B3A` | `#F6F8FA` |
| Texte secondaire | `#536777` | `#B0BFCA` |
| Action et focus | `#08766D` | `#65C8BA` |
| Texte sur action | `#FFFFFF` | `#101A24` |
| Surface du schéma | `#E6F0F1` | `#192E38` |
| Filets | `#D6E1E5` | `#2C424E` |

Les deux passes ci-dessous conservent les propositions de P02. Pour L01,
la référence ci-dessus prévaut sur les exemples de textes, polices, tailles,
couleurs et accès CV. La généralisation aux autres sections reste à vérifier.

## L-IA — Conversation panel

**16 décembre 2026 · Conversations 05 et 05.1.** Noureddine a validé D1,
D2 et D3 pour l’implémentation, puis les [rendus locaux working-01](QA.md#l-ia)
en Conversation 05.1. Ces choix priment sur les hypothèses de P02.

**D1 · Lecture.** Direction A, avec la typographie et le Markdown de B.
Le panneau de droite laisse le portfolio en arrière-plan. Sur téléphone,
un mince pourtour conserve la possibilité de fermer par clic extérieur.
Seul le fil défile entre le titre et la saisie. Les réponses s’alignent à
gauche sur la surface neutre. Les questions se détachent à droite sur pétrole.

```text
Ordinateur                          Téléphone
signature      navigation           signature    menu   Ask AI
                  +--------------+  +------------------------+
                  | assistant  × |  | assistant            × |
                  | accueil      |  |              question  |
                  | GitHub       |  | réponse, liste, lien   |
                  | expérience   |  | code                   |
                  |              |  | Jump to latest si loin |
                  | état, saisie |  | état, saisie, envoi    |
                  +--------------+  +------------------------+
```

- Reprendre la table L01 via `.portfolio-intro`, y compris dans le portail.
  Surface principale blanche `#FFFFFF` ou `#101A24`. Erreurs `#A32C32` ou
  `#FFA7A7`, toujours accompagnées de texte. Aucun changement à la racine.
- Police système, corps et saisie de 1 rem, interlignes de 25 et 24 px à
  taille normale. Titres Markdown subordonnés au dialogue, code monospace
  et liens soulignés sécables. Largeur maximale 29 rem, soit 464 px.
  Transition de 150 ms supprimée en mouvement réduit.
- Le titre évoque le travail de Noureddine. Les deux exemples reprennent
  GitBranch et FileText du schéma. Ils préremplissent la saisie et lui
  donnent le focus. Seul le visiteur envoie la question.

**D2 · Accès.** Un bouton MessageCircleQuestionMark après la navigation.
Le Header lui réserve une place jusqu’à 80 rem exclus. Au-delà, la colonne
utile de 68 rem laisse la place de flotter à droite. Icône seule sous
22 rem, de 48 à moins de 55 rem et de 80 à moins de 88 rem. Ailleurs,
afficher « Ask AI ». Le même élément garde le focus lors des bascules.
Le Hero reste descriptif.

**D3 · Reprise.** Afficher le refus près du champ, indépendamment de la
position de lecture. Réinsérer la question sans réponse dans la saisie.
Après un 429, laisser le visiteur décider quand modifier ou renvoyer sa
question. Aucun compte à rebours ni envoi spontané. Conserver les réponses
partielles. Le retour au dernier message reste volontaire après une remontée.

## Première passe du skill frontend-design

L’idée directrice est de présenter l’auteur à côté d’une réalisation que le lecteur
a déjà sous les yeux, ce portfolio. À gauche, le nom, le métier et le chemin vers
les projets. À droite, une explication courte de ce que l’assistant peut consulter.
Le portrait accompagne la signature personnelle. Le schéma de l’assistant est
le principal élément expressif du Hero. À l’échelle du portfolio, l’assistant
reste une réalisation distinctive parmi d’autres. Donner aussi à voir le travail
d’ingénierie logicielle et les applications exploitant des données métier.

Dans Selected Work, chaque étude de cas peut adopter sa propre composition
pour éclairer l’usage de l’application, la contribution personnelle de l’auteur
ou une décision technique. Conserver une identité sobre, premium et professionnelle
grâce à une typographie, des couleurs et un rythme communs.

### Palette d’essai et rôles

| Couleur | Clair | Sombre | Usage proposé |
| --- | --- | --- | --- |
| Toile | `#F6F8FA` | `#101A24` | Fond de page |
| Surface | `#FFFFFF` | À définir | Panneau du chat ou support d’un visuel |
| Encre | `#172B3A` | `#F6F8FA` | Titres, corps, icônes utiles |
| Texte secondaire | `#536777` | `#B0BFCA` | Légendes et précisions |
| Vert pétrole | `#08766D` | `#65C8BA` | Action prioritaire, liens et branche active si elle existe réellement |

Faire évoluer [globals.css](../../app/globals.css) et ses correspondances
`@theme inline`. La base actuelle utilise OKLCH, `:root`, `.dark` et
`prefers-color-scheme: dark` avec `:root:not(.light)`. Garder les mêmes rôles
dans chaque mode et contrôler la cascade, y compris les utilitaires `dark:`.
Aucun sélecteur manuel de thème n’est présupposé.

| Rôle sémantique | Points d’appui existants | Décision à tester |
| --- | --- | --- |
| Fond et texte | `--background`, `--foreground` | Poser les textes longs sur la toile |
| Surface | `--card`, `--popover` et leurs `-foreground` | Garder une surface distincte pour le dialogue, vérifier le texte d’accueil et la croix |
| Action principale | `--primary`, `--primary-foreground` | Tester le pétrole avec texte clair en mode clair et encre sombre en mode sombre |
| Secondaire et discret | `--secondary`, `--muted` et leurs `-foreground` | Séparer action secondaire et précision éditoriale, éviter les opacités cumulées |
| Accent | `--accent`, `--accent-foreground` | Signaler survol ou sélection, avec un autre indice que la couleur |
| Limites, saisie et focus | `--border`, `--input`, `--ring` | Distinguer trait décoratif et contour nécessaire. Tester un anneau de 2 px décalé de 2 px |
| Erreur | `--destructive` | Associer couleur, message explicite et solution possible |

Définir les valeurs manquantes et les états repos, survol, focus, actif,
indisponible et erreur à partir des paires réellement rendues. Vérifier sur fond
de page, surface et boutons dans les deux thèmes. Éviter un second nuancier
local au chat. Vérifier les composants encore anciens après tout changement global.

### Typographie et rythme

Tester d’abord **IBM Plex Sans**, dont les formes distinctes peuvent porter
aussi bien le nom que les explications techniques. Comparer **Geist** sur les
mêmes textes et largeurs en L01. Choisir une seule famille principale. Réserver
le monospace aux extraits techniques utiles, par exemple un chemin d’API.
Retenir une solution de repli système lisible. Évaluer le retour à la ligne du
nom et des intitulés anglais avant de choisir la famille.

Échelle indicative en px CSS à taille par défaut, à traduire en unités relatives
fluides. Les colonnes donnent taille et hauteur de ligne.

| Rôle | Mobile 320–390 | Tablette 768 | Grand écran 1440 | Graisse |
| --- | --- | --- | --- | --- |
| Nom, h1 | 36/40 | 52/56 | 64/68 | 600 ou 700 |
| Section, h2 | 28/34 | 36/42 | 42/48 | 600 |
| Projet ou poste, h3 | 22/28 | 24/30 | 28/34 | 600 |
| Métier et introduction | 18/26 | 20/29 | 22/32 | 500 |
| Corps et champ de saisie | 16/24 | 16/25 | 18/28 | 400 |
| Navigation et légende | 14/20 | 15/22 | 15/22 | 500 |

- Conteneur centré de 1 152 à 1 200 px maximum, textes alignés à gauche,
  lignes de 55 à 70 caractères quand l’espace le permet, moins de 80.
- Sur grand écran, douze colonnes et gouttières de 24 px. Hero partagé en
  sept et cinq colonnes. À 768 px, conserver une colonne si la lecture en souffre.
  Sur téléphone, marges de 16 px, puis 24 px sur tablette et 32 px au large.
- Utiliser une unité de 4 px. Grouper libellé et valeur à 8 px, texte et action à 16–24 px,
  blocs à 32–48 px, sections à 56–72 px sur mobile et 80–104 px sur ordinateur.
  Ajuster d’abord les vides si la première action sort de l’écran.
- Un fond commun relie les sections. Réserver filets, ombres et rayons à
  la délimitation d’un contrôle ou d’un calque. Éviter les hauteurs forcées
  et les règles de conteneur qui annulent le retrait des sections.

## Deuxième passe et critique

Deux variantes de composition au sein de la direction A+.

```text
1   [ Nom et métier          ] [ Grand portrait       ]
    [ Projets | CV           ] [                      ]
    [ Software ] [ AI ] [ Data ]

2   [ Portrait  Nom et métier ] [ Personal AI Portfolio ]
    [ Ce que je construis     ] [ Question et contexte  ]
    [ Projets | CV            ] [ Sources possibles     ]
    [ Contact et profils      ] [ Réponse progressive   ]
    [ Selected Work et premier cas réel                 ]
```

La première pourrait convenir à presque tout CV technique. Elle répète les trois axes et
repousse les réalisations. **La seconde est proposée.** Réduire le portrait
libère la place pour expliquer le produit. Supprimer les trois cartes permet
d’illustrer les domaines au fil des projets. Écarter une fausse fenêtre de chat,
qui ressemblerait à une saisie disponible. Le schéma doit se lire comme une
explication, même sans couleur, sans animation ou sans ouverture de l’assistant.

### Header et hero sur ordinateur

```text
nelfatimi.dev    Work   About   Experience   Expertise   Certifications   Contact    [CV]

[portrait]  Noureddine El Fatimi                 Personal AI Portfolio
            Software Engineer                    How the assistant answers
            Full-stack & Applied AI
                                                 Question + session context
I design and build business applications,                  |
intelligent assistants and data-driven           Agent selects tools if needed
interfaces.                                         /                  \
                                                 CV search         GitHub tools
[View selected work]    Download CV               Background        Project files

Contact     GitHub     LinkedIn     Email         Answers stream as they are written.

Selected Work
[Premier cas avec preuve autorisée]              [Besoin et contribution]
```

- Signature vers `/`. Faire ressortir Work par sa place. Garder les six
  destinations du [brief](BRIEF.md). Prévoir l’accès direct au CV sur validation.
  Conserver l’en-tête sticky compact, opaque si le texte en dessous gêne.
  Calculer le décalage des ancres selon la hauteur effective du header replié.
- Un seul h1, « Noureddine El Fatimi », lisible dès le premier rendu. Métier
  explicite juste après. Le texte actuel est « Software Engineer & AI Specialist ».
  Tester « Software Engineer — Full-stack & Applied AI » et, seulement si utile,
  « Building software for real-world problems. ». Cette phrase ne doit pas
  concurrencer le nom. Comparer le résumé court à la piste éditoriale complète
  « I design and build business applications, intelligent assistants and data-driven
  interfaces that turn complex information into useful software. »
- Portrait existant `public/photo.jpg`, discret et sans halo. Vérifier cadrage
  et alternative textuelle selon la proximité du nom. Action principale vers
  `#projects`. Les deux nouveaux accès CV des wireframes dépendent de la
  validation du document public. Les omettre jusque-là.
- Rendre explicites l’utilité et le choix conditionnel des outils. Exemple de
  légende anglaise à tester, « Ask about my experience or explore a project.
  Depending on the question, the assistant can search my CV or inspect a GitHub
  repository. » Les branches représentent des possibilités, sans obligation
  de consulter une source. Prévoir un équivalent textuel en ordre de lecture.
  Réserver « Try the assistant » à L06 après validation de L-IA.

### Header et hero sur mobile

```text
nelfatimi.dev                 [Menu]

[photo] Noureddine
        El Fatimi
Software Engineer
Full-stack & Applied AI

I build business applications,
AI assistants and data-driven
interfaces.

[View selected work]   Download CV
Contact   GitHub   LinkedIn   Email

Personal AI Portfolio
How the assistant answers
Question and session context
Tools used when needed
  CV search for experience
  GitHub tools for project code
The answer streams as it is written.

Selected Work
```

À 320 × 568, viser nom, métier et action projets entièrement visibles avant
défilement à zoom normal. Autoriser les retours à la ligne et l’empilement des
actions. Placer le schéma après les accès directs et conserver un petit portrait.
Les textes du wireframe sont illustratifs. À fort zoom, préserver d’abord
l’intégralité du contenu et des contrôles.

Le menu repliable contient Work, About, Experience, Expertise, Certifications,
Contact et, après accord, le CV. Basculer dès que les liens ne tiennent plus.
Donner un nom au bouton, refléter son état par `aria-expanded`, relier
`aria-controls` à une cible existante. Menu fermé, ses liens quittent la tabulation.
Échap referme et rend le focus au bouton. Après choix d’une ancre, refermer et
poursuivre la lecture à la cible sans la cacher sous le header.

## Du premier projet au contact

| Zone | Composition proposée au large | Adaptation mobile et règle éditoriale |
| --- | --- | --- |
| Selected Work | Un premier cas développé avec preuve et récit côte à côte. Varier les suivants selon leur matière. | Titre, besoin, contribution, preuve légendée, choix technique et lien de code. Réduire la complexité du visuel, garder les libellés lisibles. |
| Professional Experience | Aligner poste, entreprise, lieu et période face aux contributions et aux liens précis. | Une chronologie en flux simple, sans colonne collante. Distinguer livré, en cours et prévu en toutes lettres. |
| Technical Expertise | Associer domaine, outils et réalisation où ils ont servi. | Groupes courts. Par exemple, rapprocher JFreeChart des graphiques de Java Job Scraper. Préserver les compétences pertinentes et mesurer la longueur. |
| Certifications | Liste de titres cliquables, organisme vérifié, puis Education et périodes. | Permettre les titres multilignes. Conserver les trois justificatifs et les deux formations. |
| Contact | Courriel et profils à proximité du lien PDF. Localisation en texte si aucune destination réelle. | Rendre les adresses longues sécables et copiables. Empiler le téléchargement et les coordonnées hors de la zone du lanceur. |
| Footer | Signature, liens rapides, profils et année. | Rythme compact, cibles séparées et dernier lien atteignable sans recouvrement. |

Pour chaque cas, choisir une preuve qui explique une décision. Le portfolio peut
détailler la restauration de session déjà évoquée dans le hero. Pour ReKrute,
un schéma du parcours d’une offre peut distinguer les étapes prévues. Pour Java,
préférer une capture autorisée des filtres et du graphique. Pour le suivi sportif,
utiliser une séquence annotée réelle avec droits confirmés. En leur absence, utiliser
un schéma fidèle ou du texte. Expliquer l’information portée par chaque visuel,
fournir un texte alternatif utile et une légende si nécessaire. Ne pas inventer
d’interface, de mesure de performance ou de démonstration.

## Comportements transversaux

- **Actions** — Verbes explicites et stables en anglais. Liens pour naviguer ou
  télécharger, boutons pour modifier l’état. Distinguer les dépôts dans les noms
  accessibles. Souligner les liens en texte courant. Distinguer le focus du survol.
  Viser 44 × 44 px pour les principales cibles tactiles.
- **Icônes** — Utiliser Lucide avec un trait cohérent, 18–24 px à tester.
  Garder les icônes décoratives hors de l’arbre accessible. Nommer les boutons
  isolés. Éviter un téléphone pour LinkedIn et les flèches systématiques.
- **Chat** — Lanceur sans recouvrement. Modal nommé, focus initial interne,
  tabulation confinée, Échap, croix et clic extérieur, retour au déclencheur exact.
  Panneau fermé inaccessible au clavier et aux technologies d’assistance.
  Variante intégrée dans le flux, sans confinement. Saisie et dernier message
  visibles avec clavier virtuel. Distinguer chargement, accueil, historique,
  réponse progressive, erreurs et attente après limitation. Annonces utiles
  sans relire chaque fragment. Contrats et cas de test dans [QA](QA.md).
- **Mouvement** — Nom net dès le départ. Si utile, une transition de 120–180 ms
  pour un changement d’état demandé. En mouvement réduit, supprimer flou,
  translation, défilement doux et animations non essentielles. Donner aussi
  une indication textuelle des chargements.
- **Lecture** — Ordre du DOM cohérent avec le parcours, titres h1, h2 puis h3,
  repères de navigation, accès direct au contenu, focus visible, zoom à 200 %.
  Viser au moins 4,5:1 pour le texte courant et 3:1 pour le grand texte.
- **À écarter lors de la critique** — Mot isolé coloré dans un titre, labels
  systématiques en capitales, badges décoratifs, grilles répétitives, gradients
  accumulés, verre dépoli généralisé, effets 3D sans rapport avec un projet,
  fausses commandes et animations d’entrée répétées. Retirer tout effet dont
  on ne peut expliquer l’utilité pour le lecteur.
