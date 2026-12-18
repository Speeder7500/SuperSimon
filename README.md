# SuperSimon

Un jeu de type **Simon** : le jeu affiche une séquence de couleurs, le joueur doit la reproduire, et la séquence s'allonge d'une couleur à chaque manche réussie. Une erreur et c'est le game over.

> 🚧 Projet en cours de développement. La logique de jeu est en place, l'interface est à construire. Voir la [feuille de route](#feuille-de-route).

## Sommaire

- [Aperçu des règles](#aperçu-des-règles)
- [Stack technique](#stack-technique)
- [Structure du projet](#structure-du-projet)
- [Démarrage rapide](#démarrage-rapide)
- [Scripts disponibles](#scripts-disponibles)
- [Architecture de la logique de jeu](#architecture-de-la-logique-de-jeu)
- [Tests](#tests)
- [Feuille de route](#feuille-de-route)
- [Conventions](#conventions)

## Aperçu des règles

1. Le jeu démarre à la manche 1 avec une séquence d'**une** couleur.
2. Le jeu **montre** la séquence au joueur.
3. Le joueur **reproduit** la séquence en cliquant sur les couleurs.
4. Si la saisie est correcte et complète, une nouvelle couleur est ajoutée et la manche suivante commence.
5. Si une couleur est fausse, la partie est terminée.

Couleurs disponibles : `red`, `blue`, `green`, `yellow`, `purple`, `orange`, `pink`, `cyan`.

## Stack technique

| Domaine | Outil |
| --- | --- |
| Runtime / gestionnaire de paquets | [Bun](https://bun.sh) |
| Monorepo | Workspaces Bun + [Turborepo](https://turborepo.com) |
| Langage | TypeScript (mode `strict`) |
| Front | React 19 |
| Tests | Vitest |
| Lint | oxlint |

## Structure du projet

```
SuperSimon/
├── apps/
│   └── web/                 # Application React (interface du jeu)
│       ├── index.html
│       └── src/
│           ├── main.tsx     # Point d'entrée, monte <App /> dans #root
│           └── app.tsx      # Composant racine
├── packages/
│   └── shared/              # Logique de jeu pure, sans dépendance à l'UI
│       └── src/
│           ├── types.ts     # Types et constantes (couleurs, état, phases)
│           ├── functions.ts # Fonctions de jeu pures
│           └── game.test.ts # Tests unitaires
├── turbo.json               # Pipeline des tâches (build, test, dev…)
├── tsconfig.json            # Config TypeScript de base
└── package.json             # Workspaces et scripts racine
```

Le package `@monorepo/shared` est consommé par l'app web via `workspace:*`. Il expose deux points d'entrée :

```ts
import type { IGameState, TColor } from "@monorepo/shared/types";
import { startGame, applyInput } from "@monorepo/shared/functions";
```

## Démarrage rapide

### Prérequis

- [Bun](https://bun.sh) `1.4.4` (version indiquée dans `packageManager`)

### Installation

```bash
bun install
```

### Lancer en développement

```bash
bun run dev
```

Turbo construit d'abord `@monorepo/shared`, puis lance l'app web sur [http://localhost:3000](http://localhost:3000).

## Scripts disponibles

Tous les scripts se lancent depuis la racine et sont orchestrés par Turborepo.

| Commande | Description |
| --- | --- |
| `bun run dev` | Lance l'environnement de développement (watch sur `shared`, serveur sur `web`) |
| `bun run build` | Construit tous les packages et l'app (sortie dans `dist/`) |
| `bun run typecheck` | Vérifie les types TypeScript |
| `bun run test` | Lance les tests |
| `bun run lint` | Analyse le code avec oxlint |

## Architecture de la logique de jeu

La logique vit dans `packages/shared` sous forme de **fonctions pures** : elles ne modifient jamais l'état reçu et renvoient un nouvel état. L'UI n'a donc qu'à afficher l'état et à lui appliquer des actions.

### État du jeu

```ts
interface IGameState {
    phase: "idle" | "showing" | "waiting" | "success" | "gameover";
    sequence: TColor[];   // séquence à reproduire
    input: TColor[];      // saisies du joueur pour la manche en cours
    round: number;        // numéro de manche
}
```

### Phases

| Phase | Signification |
| --- | --- |
| `idle` | Avant le début de la partie |
| `showing` | La séquence est présentée au joueur |
| `waiting` | Le joueur peut saisir ses couleurs |
| `success` | Manche réussie *(prévue pour les animations/transitions)* |
| `gameover` | Une erreur a mis fin à la partie |

### Fonctions principales

| Fonction | Rôle |
| --- | --- |
| `createInitialState()` | État initial (`idle`) |
| `startGame()` | Démarre à la manche 1 avec une couleur, phase `showing` |
| `applyInput(state, color)` | Applique un clic joueur (ignoré hors phase `waiting`) |
| `checkUserInput(sequence, input)` | Renvoie `partial`, `complete` ou `wrong` |
| `createSequence(length)` | Génère une séquence aléatoire |
| `addColor(sequence)` | Ajoute une couleur aléatoire à la séquence |
| `pickColor()` | Tire une couleur au hasard |

> ℹ️ Le passage de `showing` à `waiting` n'est pas géré par la logique partagée : c'est à l'interface de le déclencher une fois la séquence affichée.

## Tests

```bash
bun run test
```

Les tests unitaires de la logique de jeu sont dans `packages/shared/src/game.test.ts`. Ils couvrent le tirage de couleurs, la génération de séquences, la vérification des saisies et les transitions d'état.

## Feuille de route

Cette section évolue avec le projet. Cocher les cases au fur et à mesure.

- [x] Monorepo (Bun + Turborepo) et configuration TypeScript
- [x] Types et logique de jeu pure (`packages/shared`)
- [x] Tests unitaires de la logique
- [x] Interface du jeu : plateau de 4 boutons colorés
- [x] Affichage animé de la séquence (phase `showing`)
- [x] Transition `showing` → `waiting` côté UI
- [x] Écran de démarrage et de game over
- [x] Affichage de la manche / du score
- [ ] Sons associés aux couleurs
- [ ] Meilleur score (sauvegarde locale)
- [x] Niveaux de difficulté (vitesse, nombre de couleurs)
- [ ] Déploiement

## Conventions

- **Types** préfixés par `T` (type) ou `I` (interfaces) : `TColor`, `IGameState`.
- **Logique métier** dans `packages/shared`, jamais dans l'UI.
- **Fonctions pures** : toujours renvoyer un nouvel état plutôt que muter l'existant.
- **Tests** : toute nouvelle règle de jeu s'accompagne d'un test dans `game.test.ts`.

---

*Ce README est un document vivant : à mettre à jour à chaque évolution notable (nouvelle fonctionnalité, changement d'architecture, nouveau script).*
