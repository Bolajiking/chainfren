import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const routePath = new URL('../app/api/contact/route.js', import.meta.url)

test('contact API does not expose stored submissions through an unauthenticated GET route', () => {
  const source = readFileSync(routePath, 'utf8')

  assert.doesNotMatch(source, /export\s+async\s+function\s+GET/)
})

test('contact API reports failure when a submission was saved nowhere', () => {
  const source = readFileSync(routePath, 'utf8')

  assert.match(source, /if \(!delivery\.delivered && !persisted\)[\s\S]*status: 502/)
})
