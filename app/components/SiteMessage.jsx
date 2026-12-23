'use client'
import React from 'react'
import Link from 'next/link'
import SiteHeader, { DEFAULT_CTA } from './SiteHeader'

const NAVY = '#08153C'
const pill = { display: 'inline-flex', alignItems: 'center', padding: '13px 26px', borderRadius: 9999, border: `2px solid ${NAVY}`, fontFamily: 'inherit', fontSize: 13, fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', textDecoration: 'none', cursor: 'pointer' }
const filled = { ...pill, background: NAVY, color: '#fff' }
const outline = { ...pill, background: '#fff', color: NAVY }

// Shared body for the error and page-not-found screens.
export default function SiteMessage({ title, text, onRetry }) {
  return (
    <div style={{ minHeight: '100vh', background: '#F5F4EE', color: NAVY }}>
      <SiteHeader cta={DEFAULT_CTA} />
      <main style={{ maxWidth: 900, margin: '0 auto', padding: '40px 16px 140px' }}>
        <div style={{ background: '#fff', border: `2px solid ${NAVY}`, borderRadius: 26, padding: 'clamp(32px, 6vw, 72px)' }}>
          <h1 style={{ fontSize: 'clamp(2.25rem, 6vw, 4.25rem)', fontWeight: 500, lineHeight: 1.02, letterSpacing: '-0.03em', margin: 0 }}>{title}</h1>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: '#4A5568', margin: '22px 0 32px', maxWidth: 520 }}>{text}</p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {onRetry && <button type="button" onClick={onRetry} style={filled}>Try again</button>}
            <Link href="/" style={onRetry ? outline : filled}>Go to the homepage</Link>
            {!onRetry && <Link href="/products" style={outline}>See the solutions</Link>}
          </div>
        </div>
      </main>
    </div>
  )
}
