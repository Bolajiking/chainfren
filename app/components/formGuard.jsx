import React from 'react'

// Hidden trap field. Off screen instead of display:none, which bots skip. The
// odd name and autoComplete="off" keep browsers from filling it for a person.
export function TrapField() {
  return (
    <div aria-hidden="true" style={{ position: 'absolute', left: -9999, top: 'auto', width: 1, height: 1, overflow: 'hidden' }}>
      <input type="text" name="cf_ref_check" tabIndex={-1} autoComplete="off" defaultValue="" data-cf-trap />
    </div>
  )
}

// Every form sends through here, so the server can run lib/form-guard.mjs.
export function sendForm(payload) {
  const trap = Array.from(document.querySelectorAll('input[data-cf-trap]')).some((input) => input.value !== '')
  return fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, guard: { trap, elapsed: Math.round(performance.now()) } }),
  })
}
