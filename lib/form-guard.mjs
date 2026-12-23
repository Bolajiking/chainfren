// Spam checks for every form that posts to /api/contact.
//
// 1. Trap: a hidden field that people never see. Form-filling bots fill it in.
// 2. Time: nobody loads a page and sends a form in under three seconds. A post
//    that skips the site's own forms carries no time at all and also fails.
// 3. Pattern: the spam received Sep to Dec 2026 always paired a dot-stuffed
//    Gmail address with a scrambled word or a number-only message. Both halves
//    are required, because each one alone can belong to a real person.
export const MIN_ELAPSED_MS = 3000

const PATTERN_FIELDS = ['channel', 'company', 'project', 'name', 'creatorName', 'goal', 'message']

export function isDotStuffedGmail(email) {
  const match = /^([^@\s]+)@(gmail|googlemail)\.com$/i.exec(String(email || '').trim())
  return Boolean(match) && match[1].split('.').length > 2
}

// One long letters-only word whose capitals land at random, such as
// "nDuNiTkkCbwerRqt". Names like "BlockchainPlus" keep long lowercase runs.
export function isScrambledWord(value) {
  const word = String(value || '').trim()
  if (!/^[A-Za-z]{12,}$/.test(word)) return false
  const capitals = word.match(/[A-Z]/g) || []
  const runs = word.match(/[a-z]+/g) || []
  if (capitals.length < 4 || runs.length === 0) return false
  return runs.join('').length / runs.length < 4
}

export function isNumberOnly(value) {
  return /^\d{7,}$/.test(String(value || '').trim())
}

// Returns null for a genuine entry, or a short reason that is safe to log.
export function spamReason(body) {
  const guard = body?.guard || {}
  if (guard.trap) return 'trap'
  if (!Number.isFinite(guard.elapsed) || guard.elapsed < MIN_ELAPSED_MS) return 'time'
  if (
    isDotStuffedGmail(body.email) &&
    (isNumberOnly(body.message) || PATTERN_FIELDS.some((key) => isScrambledWord(body[key])))
  ) return 'pattern'
  return null
}
