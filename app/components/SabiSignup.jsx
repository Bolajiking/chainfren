'use client'
import { sendForm, TrapField } from './formGuard'
import React, { useState } from 'react'

// Sabi email list. Posts to the same newsletter endpoint as the homepage card.
export default function SabiSignup({ source, button = 'Join the list', initialEmail = '', accent = '#FFFFFF' }) {
  const [email, setEmail] = useState(initialEmail)
  const [status, setStatus] = useState('idle') // idle | submitting | sent | invalid | failed

  const submit = async (e) => {
    e.preventDefault()
    if (status === 'submitting') return
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) { setStatus('invalid'); return }
    setStatus('submitting')
    try {
      const res = await sendForm({ formType: 'newsletter', email: email.trim(), source })
      if (!res.ok) throw new Error('failed')
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'sent') {
    return <p role="status" style={{ margin: 0, fontSize: 15, lineHeight: 1.5, color: '#fff' }}>You&apos;re on the list. We&apos;ll email you when the first broadcast is ready.</p>
  }

  return (
    <form onSubmit={submit} noValidate style={{ width: '100%', maxWidth: 520 }}>
      <TrapField />
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <input
          type="email"
          aria-label="Email address"
          autoComplete="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); if (status !== 'idle') setStatus('idle') }}
          placeholder="your@email.com"
          style={{ flex: '1 1 200px', minWidth: 0, height: 48, padding: '0 20px', borderRadius: 9999, border: '1.5px solid rgba(255,255,255,0.4)', background: 'rgba(255,255,255,0.06)', color: '#fff', fontFamily: 'inherit', fontSize: 16 }}
        />
        <button
          type="submit"
          disabled={status === 'submitting'}
          style={{ height: 48, padding: '0 24px', borderRadius: 9999, border: 'none', background: accent, color: '#08153C', fontFamily: 'inherit', fontSize: 12.5, fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', cursor: 'pointer', whiteSpace: 'nowrap' }}
        >
          {status === 'submitting' ? 'Sending…' : button}
        </button>
      </div>
      {status === 'invalid' && <p role="alert" style={{ margin: '10px 0 0', fontSize: 13, color: '#FFB4B4' }}>That email doesn&apos;t look right.</p>}
      {status === 'failed' && <p role="alert" style={{ margin: '10px 0 0', fontSize: 13, color: '#FFB4B4' }}>That didn&apos;t go through. Please try again.</p>}
    </form>
  )
}
