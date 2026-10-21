# ALIKA Focus

Tableau de bord privé d’ALIKA-KONNECT pour suivre les projets, tâches, décisions et documents depuis une vue centrale.

## État de cette version

La V1 auditée était une interface React de démonstration. Cette branche prépare une vue en lecture seule fondée sur un instantané documentaire manuel daté du 21 octobre 2026, avec sources, révisions, rapports historiques et états inconnus. Aucun pourcentage de progression n’est calculé. Elle ne contient toujours :

- aucune connexion à une base de données ;
- aucune API ni authentification réelle ;
- aucun secret ou identifiant ;
- aucune migration ;
- aucun déploiement Hostinger encore exécuté.

Les anciennes classifications et les compteurs métier de démonstration sont retirés de la vue. Les propositions d’audit restent distinctes des tâches et décisions réelles. La date de consultation des sources ne vaut pas contrôle actuel du serveur.

## Technologies

- React
- Vite
- TypeScript
- Lucide React
- ESLint
- GitHub Actions

## Prérequis

- Node.js 22 ou version LTS compatible
- npm 10 ou version ultérieure

## Installation

```bash
npm install
npm run dev
```

Vite affiche ensuite l’adresse locale de développement.

## Scripts

```bash
npm run dev        # Démarre le serveur de développement
npm run lint       # Vérifie les règles de code
npm run typecheck  # Vérifie les types TypeScript
npm run build      # Vérifie les types et génère dist/
npm test           # Vérifie le collecteur en lecture seule sans réseau
npm run check      # Exécute lint, tests, typecheck et build
npm run preview    # Prévisualise la version construite
```

## Intégration continue

Le workflow `.github/workflows/ci.yml` s’exécute sur les pushes et les pull requests ciblant `main`. Il installe les dépendances, vérifie le code et les types, puis construit l’application.

## Déploiement Hostinger

Le workflow manuel `.github/workflows/deploy-hostinger.yml` construit l’application, vérifie la cible distante, sauvegarde la version présente, transfère uniquement le contenu de `dist/`, puis contrôle l’adresse publique.

Il nécessite un environnement GitHub nommé `production` et les secrets suivants :

- `HOSTINGER_HOST`
- `HOSTINGER_PORT`
- `HOSTINGER_USER`
- `HOSTINGER_SSH_KEY`
- `HOSTINGER_APP_PATH`

La clé doit être une clé SSH dédiée au déploiement. Le chemin cible doit être absolu et confirmé sur Hostinger avant le premier lancement.

## Prochaines étapes proposées

1. Valider la structure et les libellés de l’interface.
2. Remplacer les données de démonstration par les données validées du portefeuille.
3. Concevoir l’authentification et l’API après diagnostic de l’environnement cible.
4. Configurer les secrets GitHub, valider le chemin Hostinger et lancer le premier déploiement manuel.

## Sécurité

Ne jamais ajouter de fichier `.env`, mot de passe, clé d’API ou autre secret au dépôt. Les fichiers d’environnement sont exclus par `.gitignore`.


## Audit et intégration des sources

- [Constats du 21 octobre 2026](docs/audit-2026-10-21.md) : indicateurs, preuves GitHub et recherche Drive.
- [Architecture en lecture seule](docs/architecture-readonly.md) : collecteur serveur préparé, API privée et authentification à construire.

`npm run sources:github` collecte uniquement des métadonnées GitHub dans `.private/` (ignoré par Git, hors bundle). Il nécessite un accès réseau et, pour le dépôt privé, `GITHUB_READ_TOKEN` limité à la lecture. Ce script n’est pas connecté automatiquement au frontend. Aucune donnée privée Drive n’est embarquée. Aucun déploiement ou migration n’est exécuté par cet audit.
