# Brief de la refonte du portfolio

**Référence produit** pour les objectifs et le périmètre. Lire [AGENTS](../../AGENTS.md)
pour reprendre le travail, [DESIGN](DESIGN.md) pour l’interface, [PLAN](PLAN.md)
pour les lots et [QA](QA.md) pour les constats et vérifications.

## Contexte et niveau de preuve

Noureddine El Fatimi souhaite montrer comment il conçoit et développe des applications
complètes. Le parcours doit permettre de juger son travail avant de parcourir tout son CV.
Le site reste en anglais. Les spécifications sont en français.

- **Dépôt** désigne une observation statique au commit indiqué dans [QA](QA.md).
  La présence d’un texte ou d’un lien ne prouve ni son exactitude ni sa disponibilité.
- **Audit 01** désigne une observation rapportée sur la production. La reproduire
  sur la référence de refonte en phase P03 avant d’en attribuer la cause.
- **Validé** désigne une décision humaine communiquée pour cette refonte.
- **Proposé** ou **ouvert** appelle une vérification ou un arbitrage explicite.

[Dépôt GitHub](https://github.com/noureddineFatimi/noureddineFatimi.github.io),
[production Vercel](https://noureddine-fatimi-github-io.vercel.app/) et
[Preview communiquée](https://noureddine-fatimi-github-drlh8vlj6.vercel.app/)
sont les points de repère fournis. La branche de refonte est `feat/portfolio-redesign`,
la branche de production `main`. L’association des déploiements aux commits
reste à établir. La phase P02 se limite aux cinq documents de spécification.

## À qui doit servir le site

| Lecteur | Question à résoudre | Réponse attendue |
| --- | --- | --- |
| Recruteur | Qui est Noureddine et pour quel rôle ? | Nom, métier, réalisations, expérience, formation et CV accessible |
| Responsable technique | Qu’a-t-il personnellement conçu ? | Besoin, périmètre, décision technique justifiée et preuve consultable |
| Entreprise ou collaborateur | Peut-il comprendre un problème métier comparable au nôtre ? | Usage concret, état réel du produit et moyen de contact direct |
| Développeur | Comment cela fonctionne-t-il ? | Architecture lisible, rôle des outils et liens précis vers le code disponible |

## Positionnement et direction validés

**A+ — Engineering & Product Showcase**

*Personal identity. Real applications. Intelligent systems.*

Une présentation sobre, premium et professionnelle associe présence humaine,
preuves visuelles et explication technique. L’assistant existant est à la fois
une réalisation à expliquer et une fonctionnalité transversale. Le lecteur doit
pouvoir accéder aux mêmes informations essentielles sans ouvrir le chat.

Trois dimensions guident la sélection des exemples, sans imposer de découpage graphique.

| Dimension | Ce que les réalisations doivent expliquer |
| --- | --- |
| Software Engineering | Développement full-stack, applications métier, interfaces, API et architecture applicative |
| Applied Artificial Intelligence | Assistants conversationnels, agents, recherche augmentée par récupération (RAG), outils et intégration à un produit |
| Data-driven Applications | Exploitation de données métier, tableaux de bord, visualisation interactive ou 3D et interfaces complexes |

La réussite se juge sur un parcours concret. Depuis l’accueil, reconnaître le nom
et le métier, atteindre un projet, expliquer son utilité et la contribution de
l’auteur, examiner un choix technique, puis trouver le code, le CV ou le contact.
Les critères observables figurent dans [QA](QA.md).

## Pourquoi intervenir

- **Dépôt** — [La page](../../app/page.tsx) enchaîne Header, Hero, Skills,
  Experience, Projects, Certifications, Contact, Footer et PortfolioChat en mode modal.
  Six groupes de compétences et cinq expériences précèdent les projets.
  Les projets partagent une même grille et leurs listes distinguent peu les décisions
  techniques des fonctionnalités. Le premier bouton mène au contact.
- **Dépôt** — Le nom est un paragraphe animé, le portrait est caché sous le seuil
  `lg` et le menu mobile donne peu d’informations sur son état. Le chat présente
  plusieurs risques de lisibilité et de focus détaillés dans [QA](QA.md).
- **Audit 01** — Les projets apparaîtraient après environ quatre hauteurs d’écran
  sur ordinateur et huit sur mobile. À vérifier également, le premier écran étroit,
  la longueur des compétences, les débordements de Contact, les contrastes, le
  recouvrement par le chat et la navigation clavier. Ces mesures sont provisoires.

## Parcours cible validé et inventaire à préserver

| Ordre | Zone | Contenu ou destination à conserver |
| --- | --- | --- |
| 1 | Header | Signature `nelfatimi.dev` vers `/`, navigation compacte, toutes les ancres, futur accès au CV validé |
| 2 | Hero · `#about` | Nom, métier, portrait, priorité aux projets, contact, GitHub, LinkedIn, courriel et présentation de l’assistant |
| 3 | Selected Work · `#projects` | Quatre réalisations et leurs dépôts, sous forme de mini études de cas |
| 4 | Professional Experience · `#experience` | Rôle, dates, lieu, contexte, contributions et liens de code autorisés |
| 5 | Technical Expertise · `#skills` | Domaines, technologies et exemples d’utilisation pertinents |
| 6 | Certifications · `#certifications` | Trois justificatifs liés et sous-section Education avec deux étapes de formation |
| 7 | Contact · `#contact` | Courriel, LinkedIn, localisation, domaines d’intérêt et téléchargement du PDF public |
| 8 | Footer | Identité, liens rapides, réseaux, courriel et copyright avec année dynamique |

Les intitulés visibles peuvent évoluer en anglais. Préserver les fragments d’URL
et leur fonctionnement en accès direct. Le bouton flottant reste transversal.
Le [composant Contact](../../components/contact.tsx) affiche des liens et un CV.
Son code de simulation ne correspond à aucun formulaire rendu. La localisation
pointe sur `#`. Conserver l’information et éviter de présenter une action fictive.

### Matière éditoriale disponible

Inventaire des [projets](../../components/projects.tsx) dans l’ordre du dépôt,
sans préjuger de leur ordre final. Chaque lien de code existant est à conserver.

| Projet | Angle à documenter à partir des éléments vérifiables |
| --- | --- |
| ReKrute Data Platform | Collecte et validation d’offres, orchestration avec Airflow. Le statut global `Completed` coexiste avec des transformations dbt planifiées. |
| Personal AI Portfolio | Du besoin du visiteur à la réponse en streaming, mémoire de session et choix des outils selon la question. |
| Java Job Scraper & Analyzer | Passage de la collecte aux filtres, graphiques JFreeChart et analyse avec Weka. |
| Sports Ball Detection & Tracking | Détection et suivi dans des séquences sportives, rôle du modèle et annotations réellement disponibles. |

Les [expériences](../../components/experience.tsx) mentionnent VTC France,
Oritech, WESERVEIT TECHNOLOGIES, CFG Bank et AUTO HALL. Distinguer la contribution
individuelle du travail collectif et le livré de l’en cours ou du planifié.
Faire confirmer dates, poste actuel et droits de diffusion. Vérifier aussi les
intitulés, organismes et liens dans [Certifications](../../components/certifications.tsx).

## Contraintes et arbitrages

**À préserver** — Stack et conventions décrites dans [AGENTS](../../AGENTS.md),
thèmes clair et sombre, navigation mobile et clavier, contrats et comportement
du chat détaillés dans [QA](QA.md). L’agent peut mobiliser la recherche sur le CV
ou les outils GitHub selon le besoin. Le schéma du README ne garantit pas deux
consultations à chaque question.

**Hors refonte visuelle** — Backend, routes, agent, indexation, données Pinecone,
Redis, protections, quotas, scripts, PDF, modifications CI/CD et nouvelles
dépendances sans mandat dédié. Aucune métrique, qualification, conversation,
capture, fonctionnalité livrée ou recommandation inventée. Exclure secrets,
données professionnelles confidentielles et ressources sans permission.

**Décisions ouvertes** — Le suivi détaillé se trouve dans [PLAN](PLAN.md).

- Déterminer la source de vérité professionnelle et la version publique du CV.
  [Le script](../../scripts/upsertVectorData.ts) cible `cv/CV_NOUREDDINE_ELFATIMI.pdf`,
  le téléchargement vise `public/CV_NOUREDDINE_ELFATIMI.pdf`. Les empreintes diffèrent.
  L’audit signale des écarts de contenu. L’état de l’index actif reste inconnu.
  Maintenir le téléchargement existant et attendre l’accord avant tout nouvel accès.
- Harmoniser l’intitulé, les métadonnées, le résumé et la disponibilité.
  Valider l’ordre et l’importance des projets selon preuves, pertinence et
  complémentarité. Confirmer les contributions, statuts et visuels utilisables.
- Tester la palette, la famille typographique et la composition proposées.
  Réserver la décision d’ajouter « Try the assistant » à l’après-validation du chat.
