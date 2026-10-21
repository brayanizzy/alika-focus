export type EvidenceKind = 'repository' | 'reported' | 'unknown'
export type Evidence = {
  id: string; label: string; url: string; revision: string
  sourceDate: string; checkedAt: string; kind: EvidenceKind; scope: string
}
export type Finding = { label: string; value: string | null; evidenceIds: string[] }
export type Project = { name: string; category: string; findings: Finding[]; nextStep: string }
const focusSha = 'b4411bb3402d1b9a2a4be6deb9b0b1b508bf35a4'
const lyneSha = '227342bddb95d1160cd7dc84435b2d308e2289d0'
export const checkedAt = '2026-10-21'
export const evidence: Evidence[] = [
  { id: 'focus-readme', label: 'ALIKA Focus — README', url: `https://github.com/brayanizzy/alika-focus/blob/${focusSha}/README.md`, revision: focusSha, sourceDate: '2026-10-21', checkedAt, kind: 'repository', scope: 'Interface React, sans API, base ni authentification ; déploiement non exécuté selon le README.' },
  { id: 'focus-demo', label: 'ALIKA Focus — données initiales', url: `https://github.com/brayanizzy/alika-focus/blob/${focusSha}/src/data/dashboard.ts`, revision: focusSha, sourceDate: '2026-10-21', checkedAt, kind: 'repository', scope: 'Tableaux statiques : projets, priorités, tâches, décisions, documents, dates et pourcentages de démonstration.' },
  { id: 'focus-deploy', label: 'Workflow manuel Hostinger', url: `https://github.com/brayanizzy/alika-focus/blob/${focusSha}/.github/workflows/deploy-hostinger.yml`, revision: focusSha, sourceDate: '2026-10-21', checkedAt, kind: 'repository', scope: 'Procédure présente ; son existence ne prouve pas une livraison.' },
  { id: 'focus-ci', label: 'Dernier contrôle GitHub observé', url: 'https://github.com/brayanizzy/alika-focus/actions/runs/39587308747', revision: focusSha, sourceDate: '2026-10-21T10:48:45Z', checkedAt, kind: 'repository', scope: 'Conclusion startup_failure ; aucune réussite de CI déduite.' },
  { id: 'lyne-head', label: 'LYNE — dernier commit main observé', url: `https://github.com/brayanizzy/lynerestau/commit/${lyneSha}`, revision: lyneSha, sourceDate: '2026-10-09T00:31:12Z', checkedAt, kind: 'repository', scope: 'Diagnostic SQL compressé en lecture seule ; ne prouve pas son exécution serveur.' },
  { id: 'lyne-phase2', label: 'LYNE — clôture Phase 2 avec réserves', url: `https://github.com/brayanizzy/lynerestau/blob/${lyneSha}/docs/cloture-phase-2-20261009.md`, revision: lyneSha, sourceDate: '2026-10-09', checkedAt, kind: 'reported', scope: 'Validation fonctionnelle consignée. Impression physique et restauration serveur restent à vérifier. Reprise baseline confirmée par l’utilisateur selon le rapport.' },
  { id: 'lyne-menu', label: 'LYNE — rapport catalogue Phase 3', url: `https://github.com/brayanizzy/lynerestau/blob/${lyneSha}/docs/phase-3-menu-20261009.md`, revision: lyneSha, sourceDate: '2026-10-09', checkedAt, kind: 'reported', scope: 'Catalogue développé, 84 tests et recette locale consignés. Activation distante et clôture Phase 3 non confirmées ; contrôles non réexécutés pendant cet audit.' },
  { id: 'lyne-incident', label: 'LYNE — dernier incident et diagnostic', url: `https://github.com/brayanizzy/lynerestau/blob/${lyneSha}/AGENTS.md`, revision: lyneSha, sourceDate: '2026-10-09', checkedAt, kind: 'reported', scope: 'Erreur SQL 1064 rapportée ; diagnostic après interruption attendu. Catalogue serveur non confirmé. Historique, pas un relevé actuel.' },
]
export const projects: Project[] = [
  { name: 'ALIKA Focus', category: 'Développement logiciel', findings: [
    { label: 'Interface', value: 'V1 React avec données initiales de démonstration', evidenceIds: ['focus-readme', 'focus-demo'] },
    { label: 'Connexion aux données et authentification', value: 'Absentes dans la version auditée', evidenceIds: ['focus-readme'] },
    { label: 'Préparation Hostinger', value: 'Workflow manuel et procédure présents', evidenceIds: ['focus-deploy'] },
    { label: 'CI observée', value: 'startup_failure', evidenceIds: ['focus-ci'] },
    { label: 'État actuel de focus.alikakonnect.com', value: null, evidenceIds: [] },
    { label: 'Progression globale', value: null, evidenceIds: [] },
  ], nextStep: 'Préparer les sources en lecture seule puis une authentification serveur avant toute donnée privée en ligne.' },
  { name: 'LYNE Restaurant', category: 'Développement logiciel', findings: [
    { label: 'Dernier commit main observé', value: '227342b — 9 octobre 2026', evidenceIds: ['lyne-head'] },
    { label: 'Phase 2 — état documenté', value: 'Validée fonctionnellement avec réserves', evidenceIds: ['lyne-phase2'] },
    { label: 'Catalogue Phase 3 — état documenté', value: 'Développé et testé localement ; activation serveur non confirmée', evidenceIds: ['lyne-menu', 'lyne-incident'] },
    { label: 'État actuel du serveur et des phases 4 à 6', value: null, evidenceIds: [] },
    { label: 'Progression globale', value: null, evidenceIds: [] },
  ], nextStep: 'Rapprocher le diagnostic et les livraisons postérieurs au 9 octobre avec leurs preuves ; ne rejouer aucune migration.' },
]
// Les modèles Drive restent dans le rapport privé du dépôt, hors bundle public.
export const proposedActions = [
  'Définir des critères de recette et un périmètre avant tout calcul de progression.',
  'Rapprocher les interventions LYNE récentes avec les sources versionnées.',
]
export const kindLabels: Record<EvidenceKind, string> = {
  repository: 'Constat du dépôt', reported: 'Rapport historique', unknown: 'Inconnu',
}

