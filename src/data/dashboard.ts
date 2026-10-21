export type ProjectStatus = 'Actif' | 'Suspendu' | 'Historique'

export type Project = {
  name: string
  category: string
  status: ProjectStatus
  priority: 'Critique' | 'Haute' | 'Normale'
  summary: string
  nextStep: string
  verifiedAt: string
  progress: number
}

export const projects: Project[] = [
  {
    name: 'ALIKA Focus',
    category: 'Développement logiciel',
    status: 'Actif',
    priority: 'Critique',
    summary: 'Initialisation de la V1 du portefeuille opérationnel.',
    nextStep: 'Valider la structure du tableau de bord.',
    verifiedAt: '21 oct. 2026',
    progress: 38,
  },
  {
    name: 'LYNE Restaurant',
    category: 'Développement logiciel',
    status: 'Actif',
    priority: 'Haute',
    summary: 'État historique disponible, environnement actuel à confirmer.',
    nextStep: 'Réaliser un diagnostic en lecture seule.',
    verifiedAt: '20 oct. 2026',
    progress: 72,
  },
  {
    name: 'Campagne formations',
    category: 'Communication et graphisme',
    status: 'Suspendu',
    priority: 'Normale',
    summary: 'Contenu en attente de validation avant production visuelle.',
    nextStep: 'Confirmer l’offre et les dates.',
    verifiedAt: '18 oct. 2026',
    progress: 24,
  },
  {
    name: 'Archive supports 2025',
    category: 'Autres',
    status: 'Historique',
    priority: 'Normale',
    summary: 'Anciens supports conservés pour référence.',
    nextStep: 'Aucune action planifiée.',
    verifiedAt: '12 janv. 2026',
    progress: 100,
  },
]

export const tasks = [
  {
    title: 'Confirmer les données du portefeuille',
    project: 'ALIKA Focus',
    state: 'À valider',
    priority: 'Haute',
  },
  {
    title: 'Vérifier l’état réel du serveur',
    project: 'LYNE Restaurant',
    state: 'Bloquée',
    priority: 'Critique',
  },
  {
    title: 'Classer les documents récents',
    project: 'ALIKA Focus',
    state: 'À faire',
    priority: 'Normale',
  },
]

export const decisions = [
  {
    title: 'Valider la structure de navigation V1',
    project: 'ALIKA Focus',
    proposedAt: '21 oct. 2026',
  },
  {
    title: 'Confirmer l’architecture API après diagnostic',
    project: 'ALIKA Focus',
    proposedAt: '21 oct. 2026',
  },
]

export const documents = [
  {
    title: 'Spécification initiale',
    project: 'ALIKA Focus',
    type: 'Spécification',
    version: 'v1.0',
    verifiedAt: '21 oct. 2026',
  },
  {
    title: 'Procédure de diagnostic SSH',
    project: 'Infrastructure',
    type: 'Procédure',
    version: 'v1.0',
    verifiedAt: '21 oct. 2026',
  },
  {
    title: 'Dernier état connu',
    project: 'LYNE Restaurant',
    type: 'Compte rendu',
    version: 'Historique',
    verifiedAt: '20 oct. 2026',
  },
]
