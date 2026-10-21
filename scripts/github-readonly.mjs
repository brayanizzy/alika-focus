// Node 22+. Exécution manuelle hors navigateur ; aucune écriture distante.
import { mkdir, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

const repositories = new Set(['brayanizzy/alika-focus', 'brayanizzy/lynerestau'])
export async function collectRepository(repository, { request = fetch, token, now = () => new Date().toISOString() } = {}) {
  if (!repositories.has(repository)) throw new Error('Dépôt non autorisé')
  const observations = []
  // Une collecte de métadonnées ne décide jamais d’une progression métier.
  for (const [key, path] of [['head', 'commits?per_page=1'], ['runs', 'actions/runs?per_page=1']]) {
    const url = `https://api.github.com/repos/${repository}/${path}`
    const checkedAt = now()
    try {
      const response = await request(url, {
        method: 'GET', redirect: 'error', signal: AbortSignal.timeout(15000),
        headers: { Accept: 'application/vnd.github+json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      })
      if (!response.ok) throw new Error('Source indisponible')
      const data = await response.json()
      const item = key === 'head' ? data[0] : data.workflow_runs?.[0]
      if (key === 'head' && (!item || !/^[a-f0-9]{40}$/.test(item.sha) || !Number.isFinite(Date.parse(item.commit?.committer?.date)))) throw new Error('Réponse invalide')
      if (key === 'runs' && (!Number.isSafeInteger(data.total_count) || data.total_count < 0 || !Array.isArray(data.workflow_runs) || (data.total_count > 0 && !item))) throw new Error('Réponse invalide')
      if (key === 'runs' && item && (!/^[a-f0-9]{40}$/.test(item.head_sha) || typeof item.status !== 'string' || !Number.isFinite(Date.parse(item.updated_at)) || !(item.conclusion === null || typeof item.conclusion === 'string'))) throw new Error('Réponse invalide')
      observations.push({
        key, url, checkedAt, state: 'observed',
        revision: key === 'head' ? item.sha : item?.head_sha ?? null,
        sourceDate: key === 'head' ? item.commit.committer.date : item?.updated_at ?? null,
        // Projection minimale : pas de noms, emails, corps de document ni réponse brute.
        value: key === 'head' ? { sha: item.sha } : item ? { status: item.status, conclusion: item.conclusion } : null,
      })
    } catch {
      // Aucun remplacement par zéro, succès, donnée de démo ou état précédent.
      observations.push({ key, url, checkedAt, state: 'unavailable', revision: null, sourceDate: null, value: null })
    }
  }
  return { schemaVersion: 1, repository, observations, businessProgress: null }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = []
  for (const repository of repositories) result.push(await collectRepository(repository, { token: process.env.GITHUB_READ_TOKEN }))
  // Ce répertoire est ignoré par Git et n’est jamais sous public/ ou dist/.
  await mkdir('.private', { recursive: true, mode: 0o700 })
  await writeFile('.private/github-observations.json', JSON.stringify(result, null, 2) + '\n', { mode: 0o600 })
  console.log('Instantané privé enregistré. Aucune donnée injectée automatiquement dans le frontend.')
  if (result.some(r => r.observations.some(o => o.state === 'unavailable'))) process.exitCode = 1
}
