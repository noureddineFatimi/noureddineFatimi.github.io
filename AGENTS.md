# Travailler sur le portfolio de Noureddine El Fatimi

Refonte progressive d’un portfolio personnel en anglais. La direction A+ met
l’identité, les applications réelles et l’assistant IA au premier plan.
Les documents de travail peuvent rester en français.

## Reprendre une conversation

1. Lire ce fichier et les éventuelles instructions locales. Choisir les références utiles.
   - [BRIEF](doc/portfolio-redesign/BRIEF.md) fait foi pour les objectifs, le contenu et les limites.
   - [DESIGN](doc/portfolio-redesign/DESIGN.md) rassemble les choix UI et les pistes à valider.
   - [PLAN](doc/portfolio-redesign/PLAN.md) donne l’avancement, les dépendances et le backlog.
   - [QA](doc/portfolio-redesign/QA.md) définit les contrôles, les preuves et les résultats.
2. Charger le skill adapté. Pour tout travail visuel, lire [frontend-design](.agents/skills/frontend-design/SKILL.md).
   Proposer palette, typographie, composition et wireframes, puis critiquer le plan
   au regard du contenu réel avant de coder. Respecter les choix déjà validés.
3. Vérifier `git status --short --branch --untracked-files=all` et `git rev-parse HEAD`.
   Préserver les changements présents. Identifier le lot demandé, ses prérequis et ses critères QA.
4. Présenter un plan limité. Respecter le périmètre de la conversation et du lot.
   Implémenter uniquement ce qui est autorisé. Consigner les découvertes hors lot dans PLAN.
5. Exécuter les contrôles applicables de QA, relire le diff et les nouveaux fichiers.
   Mettre à jour PLAN et QA dans le périmètre autorisé. Indiquer les contrôles non exécutés,
   les écarts préexistants et les décisions encore attendues.
6. Soumettre à validation humaine. Attendre l’autorisation de versionner et de pousser.
   Après push autorisé, vérifier la Preview du bon commit et consigner le résultat.

## Repères et conventions

- Next.js 16 App Router, React 19, TypeScript strict, imports `@/` depuis la racine.
  `app/page.tsx` assemble les sections, `app/layout.tsx` porte langue et métadonnées.
  Suivre les conventions TSX voisines. Limiter les composants client aux besoins interactifs.
- `components/` contient les sections et `components/ui/` les primitives.
  Réutiliser Tailwind 4, les tokens de `app/globals.css`, shadcn/ui, Base UI, Lucide et Motion.
  Préserver ancres, clavier, mobile, thèmes et mouvement réduit.
- Utiliser pnpm et le lockfile existant. Justifier tout changement de dépendance,
  police téléchargée, configuration ou workflow et obtenir l’accord avant modification.
- `public/` contient les ressources publiques. `cv/` alimente le script d’indexation.
  Faire valider faits, CV public, contenus professionnels, droits sur les visuels
  et arbitrages éditoriaux avant de les publier. Ne rien inventer.

## Limites et vérifications

- Préserver les contrats de `components/portfolio-chat.tsx` avec le Vercel AI SDK.
  Hors mandat explicite, ne toucher ni à `app/api/`, `lib/`, `scripts/`,
  ni aux PDF, données RAG/Pinecone, sessions Redis, outils GitHub ou limites.
  Ne pas dépendre de `app/chat/`, ignoré par Git.
- Ne jamais consulter, imprimer ni enregistrer les valeurs de secrets. Exclure
  données client, historiques réels et captures internes non autorisées des livrables.
- Avant navigateur ou tests, appliquer les précautions de QA. L’accueil charge
  l’historique au montage et un test local ignoré peut appeler un service externe.
  Vérifier l’isolation, le coût et l’autorisation des appels, y compris en Preview.
- Pour le code, vérifier séparément tests, types, build et lint si opérationnel,
  puis console, responsive, accessibilité et non-régression selon le lot.
  Pour une mission documentaire seule, vérifier chemins, références, cohérence et état Git.
- Pendant la refonte active, travailler sur `feat/portfolio-redesign`. Après sa
  clôture, choisir pour chaque mission une branche adaptée à son périmètre.
  Réserver `main` à la production.
  Aucun déploiement ni fusion sans autorisation. Attendre la validation globale
  avant toute fusion. Ne jamais présumer l’isolation des ressources Vercel.
