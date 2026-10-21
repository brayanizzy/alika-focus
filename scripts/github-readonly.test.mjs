import test from 'node:test'
import assert from 'node:assert/strict'
import { collectRepository } from './github-readonly.mjs'

const sha = 'a'.repeat(40)
const date = '2026-10-21T10:48:45Z'
test('refuse un dépôt arbitraire avant tout appel réseau', async () => {
  await assert.rejects(collectRepository('other/private', { request: () => assert.fail('réseau interdit') }))
})
test('GET uniquement, conserve startup_failure sans inventer de progression', async () => {
  const result = await collectRepository('brayanizzy/alika-focus', {
    now: () => date,
    request: async (url, options) => {
      assert.equal(options.method, 'GET')
      assert.equal(options.redirect, 'error')
      assert.equal(new URL(url).hostname, 'api.github.com')
      return { ok: true, json: async () => url.includes('/commits') ? [{ sha, commit: { committer: { date }, author: { email: 'excluded' } } }] : { total_count: 1, workflow_runs: [{ head_sha: sha, status: 'completed', conclusion: 'startup_failure', updated_at: date }] } }
    },
  })
  assert.equal(result.observations[1].value.conclusion, 'startup_failure')
  assert.equal(result.businessProgress, null)
  assert.ok(!JSON.stringify(result).includes('excluded'))
})
for (const status of [401, 403, 404, 429, 500]) {
  test(`HTTP ${status} devient indisponible, jamais zéro ou succès`, async () => {
    const result = await collectRepository('brayanizzy/lynerestau', { request: async () => ({ ok: false, status }) })
    assert.ok(result.observations.every(o => o.state === 'unavailable' && o.value === null))
  })
}
test('erreur réseau et réponse malformée deviennent indisponibles', async () => {
  for (const request of [async () => { throw Error('token secret') }, async () => ({ ok: true, json: async () => ({}) })]) {
    const result = await collectRepository('brayanizzy/lynerestau', { request })
    assert.ok(result.observations.every(o => o.state === 'unavailable'))
    assert.ok(!JSON.stringify(result).includes('token secret'))
  }
})
