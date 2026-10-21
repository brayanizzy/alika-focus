# Intégration progressive des sources

## Étape préparée dans ce lot

Vue React → instantané documentaire manuel → références GitHub immuables.
Le modèle distingue date des faits, consultation et révision ; un rapport ancien
reste historique même s’il vient d’être relu. Les états métier inconnus sont
représentés par null, jamais 0 %. Les actions proposées ne sont pas des décisions.

Exécuter localement les contrôles avec npm run check et npm test.
Le collecteur optionnel s’exécute par npm run sources:github avec Node 22+.
GITHUB_READ_TOKEN, si nécessaire pour le dépôt privé, reste dans l’environnement
serveur ; aucune variable VITE_ ne doit contenir ce secret. Utiliser une installation
GitHub App limitée aux dépôts choisis, permissions de lecture uniquement
(Contents et Actions pour ce collecteur). Ne pas réutiliser une clé de déploiement.

Le collecteur n’accepte pas d’URL fournie par le navigateur. Il effectue uniquement
des GET vers api.github.com sur les deux dépôts autorisés, refuse les redirections,
limite le temps d’attente et valide les champs consommés. Il ne télécharge pas
les corps de documents. La sortie .private/github-observations.json est ignorée
par Git, hors dist/ et public/, avec mode 600. Un échec 401/403/404/429/5xx,
réseau ou format produit unavailable/null et un code de sortie non nul.
Il n’infère ni santé distante, ni livraison, ni avancement métier.
Les essais de ce lot utilisent des réponses simulées ; les faits GitHub de
l’audit ont été lus via le connecteur autorisé, pas par ce script.

## Étape suivante : service privé de consultation

Introduire une API/BFF sur la même origine avant de connecter Drive à l’interface.
Ne pas exposer .private/ par un serveur statique. Séparer :

- connecteurs serveur GitHub/Drive en lecture seule et identifiants de service ;
- stockage privé des observations et révisions, sans données métier copiées inutilement ;
- politique d’autorisation par utilisateur, projet et source ;
- GET /api/v1/projects et GET /api/v1/evidence produisant des projections autorisées.

Contrat cible d’observation : id, projectId, sourceId, sourceUrl, revision,
sourceDate, checkedAt, lastSuccessfulCheckAt, observationState
(observed/unavailable/stale), evidenceKind (repository/reported/template),
scope et value nullable. État métier distinct (unknown par défaut).
Conserver la dernière réussite et la dernière tentative séparément ; en panne,
ne pas remplacer silencieusement une erreur par l’ancienne valeur.
Fraîcheur configurable par type de source ; bannière périmée et date visible
quand le délai est dépassé. Aucun pourcentage tant que critères, numérateur,
dénominateur, exclusions et validation ne sont pas disponibles.

Lecture GitHub : pinner le SHA avant de lire les fichiers, paginer explicitement
les collections et signaler une collecte partielle. Employer ETag/If-None-Match
et backoff pour les limites ; un run réussi prouve uniquement ce run pour ce SHA.
Lecture Drive : liste de fichiers sélectionnés, scopes de lecture minimaux ;
métadonnées et texte nécessaires seulement, révision/empreinte et dates.
Ne jamais interpréter un modèle vide comme un rapport rempli.
Ne pas diffuser automatiquement les résultats de recherche génériques.

## Authentification future — conditions de raccordement

Authentifier côté serveur avec OIDC ou sessions opaques révocables, cookie
Secure/HttpOnly/SameSite, rotation et expiration. Stocker les sessions et secrets
hors dossier public ; vérifier les droits à chaque GET, sans confiance dans un
rôle React. Refus par défaut : 401 sans session, 403 sans accès à la source.
Un administrateur Focus ne reçoit pas implicitement tous les droits Drive.
L’utilisation d’un compte de service ne dispense pas de vérifier les droits
de l’utilisateur final et de gérer les révocations.

Utiliser Cache-Control: private, no-store pour les réponses privées ; ne pas
mettre les données dans le HTML public, les logs ou localStorage. HTTPS et
origines autorisées ; éviter CORS permissif. Journaliser les accès avec identifiants
et dates, sans tokens ni contenu privé. Protéger les futures mutations par
contrôle d’origine/CSRF et permissions dédiées ; aucune mutation source prévue ici.
Prévoir des tests d’isolement entre projets et de révocation avant ouverture.

## Ordre de mise en service proposé

1. Examiner cette branche et vérifier les constats ; conserver main et la production.
2. Diagnostiquer la CI startup_failure séparément, sans prétendre qu’un test de
   build local résout le démarrage GitHub Actions.
3. Mettre en place API privée, authentification et autorisations ; tester 401/403,
   isolation entre utilisateurs et révocation.
4. Activer GitHub en lecture seule sur les dépôts sélectionnés ; servir les
   observations via l’API authentifiée, pas via import dans React.
5. Connecter les fichiers Drive validés et rapprocher les preuves LYNE récentes.
6. Préparer ensuite le déploiement focus.alikakonnect.com après diagnostic de la
   cible, test de restauration, configuration des secrets et recette.

Aucun SSH, migration, écriture Drive, fusion ou lancement du workflow Hostinger
n’est effectué par ce lot.
