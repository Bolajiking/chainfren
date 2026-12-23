import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { archiveLabel, currentFirst } from '../lib/blog-archive.mjs'

const post = (id, createdAt) => ({ id, sys: { createdAt } })

test('posts from 2024 or earlier are labelled, newer and undated posts are not', () => {
  assert.equal(archiveLabel('2024-07-15T10:00:00Z'), 'Archive, 2024')
  assert.equal(archiveLabel('2026-03-01T10:00:00Z'), null)
  assert.equal(archiveLabel(undefined), null)
})

test('a new post leads the archive without reordering it', () => {
  const ids = currentFirst([post('a', '2024-07-15'), post('b', '2024-07-24'), post('c', '2026-03-01')]).map((p) => p.id)
  assert.deepEqual(ids, ['c', 'a', 'b'])
})

test('the blog never invents articles when the CMS is unavailable', () => {
  const source = readFileSync(new URL('../app/(mainpage)/blog/page.jsx', import.meta.url), 'utf8')
  assert.doesNotMatch(source, /placeholderArticles/)
})
