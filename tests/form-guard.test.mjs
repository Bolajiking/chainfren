import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import test from 'node:test'
import { isScrambledWord, spamReason } from '../lib/form-guard.mjs'

const human = { trap: false, elapsed: 20000 }

test('trap, speed and missing form data are refused', () => {
  const entry = { email: 'ada@example.com', message: 'Hello, can we talk?' }
  assert.equal(spamReason({ ...entry, guard: { trap: true, elapsed: 20000 } }), 'trap')
  assert.equal(spamReason({ ...entry, guard: { trap: false, elapsed: 400 } }), 'time')
  assert.equal(spamReason(entry), 'time')
  assert.equal(spamReason({ ...entry, guard: human }), null)
})

test('the spam pattern needs both halves', () => {
  const dotted = 'q.a.zu.b.4.1@gmail.com'
  assert.equal(spamReason({ email: dotted, channel: 'qWnDuRiTkkCbweRqt', guard: human }), 'pattern')
  assert.equal(spamReason({ email: dotted, message: '5550104477', guard: human }), 'pattern')
  // Each half alone can belong to a real person.
  assert.equal(spamReason({ email: dotted, message: 'I run a podcast in Accra.', guard: human }), null)
  assert.equal(spamReason({ email: 'ada@gmail.com', message: '08030000000', guard: human }), null)
  assert.equal(spamReason({ email: 'ada.b.obi@gmail.com', guard: human }), null)
})

test('real-looking channel names are not scrambled words', () => {
  for (const name of ['BlockchainPlus', 'AfricanCreatorsNetwork', 'MTVBaseAfrica', 'arewacryptohub', 'LAGOSNIGHTLIFE', 'Lagos Sports TV']) {
    assert.equal(isScrambledWord(name), false, name)
  }
})

test('every form sends through the shared guard', () => {
  const root = fileURLToPath(new URL('../app/', import.meta.url))
  const direct = readdirSync(root, { recursive: true })
    .filter((f) => /\.jsx?$/.test(f) && !f.endsWith('formGuard.jsx'))
    .filter((f) => /fetch\(\s*['"`]\/api\/contact/.test(readFileSync(path.join(root, f), 'utf8')))
  assert.deepEqual(direct, [])
})
