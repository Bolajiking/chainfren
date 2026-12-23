'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import SiteHeader from '../../components/SiteHeader'
import SiteFooter from '../../components/SiteFooter'
import AgencyContactModal from '../../components/AgencyContactModal'
import StarFactorNotifyCard from '../../components/StarFactorNotifyCard'
import ChainfrenIcon from '../../components/ChainfrenIcon'
import { Fren } from '../../components/Frens'
import { CF, PRODUCTS, FEATURED, SOLUTION_PERSONAS, productByKey } from '../../config/stack'
import { SOLUTION_CONTENT } from '../../config/solutionsContent'
import { SITE, ID, SchemaScript } from '../../config/siteSchema'

// INDEX-ONLY SCHEMA. Lives here, not in layout.jsx: a layout wraps every
// child route, so declaring the index FAQ there attached it to all four
// product pages and the six verticals — pages that do not display those
// questions. Google requires structured data to match visible content.
//
// The index carried a five-question FAQ that existed only as rendered HTML —
// invisible to an engine looking for an answer it can attribute. It is the page
// most likely to be asked "what does Chainfren sell", so it gets both the
// enumerable product list and the FAQ as data.
const FAQ_ITEMS = [
  { q: 'What are Chainfren’s solutions?', a: 'Four solutions. Growth Engine takes you direct to your audience. Owned Channels gives you a media channel of your own. Community gives people a reason to stay. AI Studio helps you run it without a bigger team.' },
  { q: 'Do I need to understand Web3 to use them?', a: 'No. We handle that part. Crypto only appears where it solves a real problem, such as getting paid directly across borders.' },
  { q: 'Are these self-serve tools or done-with-you builds?', a: 'Both. You can run TiVi yourself. We deliver the other solutions with you, then hand over what we build.' },
  { q: 'What does an engagement cost?', a: 'It depends on your stage, audience and goals. Work ranges from a short diagnostic to a multi-month build. Tell us what you’re building and we’ll match you to the right solution and price.' },
  { q: 'How do we start?', a: 'Tell us what you’re building. The form takes 60 seconds. A real person reads it and replies within 24 hours.' },
]

const schema = [
  {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${SITE.url}/products#webpage`,
    url: `${SITE.url}/products`,
    name: 'Chainfren Solutions',
    description:
      'Chainfren’s four solutions: Growth Engine, Owned Channels, Community, and AI Studio.',
    isPartOf: { '@id': ID.website },
    about: { '@id': ID.org },
    inLanguage: 'en',
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: PRODUCTS.length,
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      itemListElement: PRODUCTS.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Service',
          '@id': `${SITE.url}${p.url}#service`,
          name: `Chainfren ${p.name}`,
          url: `${SITE.url}${p.url}`,
          description: SOLUTION_CONTENT[p.key]?.definitional,
          provider: { '@id': ID.org },
        },
      })),
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE.url}/products#faq`,
    mainEntity: FAQ_ITEMS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
      { '@type': 'ListItem', position: 2, name: 'Solutions', item: `${SITE.url}/products` },
    ],
  },
]


const SERIF = 'Georgia, "Times New Roman", serif'
const CARD_BASE = { borderRadius: 28, border: `2px solid ${CF.dark}`, position: 'relative', overflow: 'hidden', height: '100%', transition: 'transform 400ms cubic-bezier(0.22,1,0.36,1)' }

const openContact = () => { if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('cf:open-contact')) }

function Eyebrow({ children, color = CF.dark }) {
  return <span style={{ fontSize: 11, fontWeight: 450, letterSpacing: '0.12em', textTransform: 'uppercase', color }}>{children}</span>
}
function Arrow({ size = 14 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="13 6 19 12 13 18" /></svg>
}

function Hero() {
  const lead = productByKey('growth-engine')
  return (
    <section style={{ maxWidth: 1480, margin: '0 auto', padding: '20px 16px 0' }}>
      <div className="pv-hero" style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 8, alignItems: 'stretch' }}>
        <div style={{ gridColumn: 'span 8' }} className="pv-hero-main">
          <div style={{ ...CARD_BASE, background: CF.white, padding: 'clamp(28px, 4vw, 44px)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 520 }}>
            <Eyebrow color={CF.muted}>Chainfren Solutions</Eyebrow>
            <h1 style={{ fontSize: 'clamp(2.5rem, 5.5vw, 5rem)', fontWeight: 500, lineHeight: 1.0, letterSpacing: '-0.03em', color: CF.dark, margin: '24px 0 0' }}>
              Four ways to <span style={{ fontStyle: 'italic', background: `linear-gradient(110deg, ${CF.dark} 40%, ${CF.accent} 60%, ${CF.dark} 80%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>own</span> what you build.
            </h1>
            <p style={{ fontSize: 19, color: CF.muted, lineHeight: 1.55, maxWidth: 640, marginTop: 24 }}>
              Grow your reach. Give people a channel you own and a reason to stay. Run it all with AI. Each solution is built to leave you owning more than you started with.
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 32, flexWrap: 'wrap' }}>
              <button onClick={openContact} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '13px 26px', borderRadius: 9999, border: `2px solid ${CF.dark}`, background: CF.dark, color: '#fff', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 450, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Tell us what you’re building <Arrow /></button>
              <a href="#products" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '13px 26px', borderRadius: 9999, border: `2px solid ${CF.dark}`, background: CF.white, color: CF.dark, textDecoration: 'none', fontFamily: 'inherit', fontSize: 13, fontWeight: 450, letterSpacing: '0.06em', textTransform: 'uppercase' }}>See the solutions</a>
            </div>
          </div>
        </div>
        <div style={{ gridColumn: 'span 4', display: 'grid', gap: 8, gridTemplateRows: '1.3fr 1fr' }} className="pv-hero-side">
          <Link href={lead.url} style={{ textDecoration: 'none' }}>
            <div style={{ ...CARD_BASE, background: CF.dark, color: '#fff', padding: '26px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundImage: `radial-gradient(70% 60% at 90% 10%, ${lead.accent}44, transparent 60%)` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Eyebrow color={lead.accent}>Featured · Early access</Eyebrow>
                <Fren pose={lead.pose} colorA="#fff" colorB={lead.accent} sw={18} size={56} style={{ width: 56, height: 56, flexShrink: 0, opacity: 0.9 }} />
              </div>
              <div>
                <div style={{ fontSize: 24, fontWeight: 500, letterSpacing: '-0.01em', marginBottom: 8 }}>{lead.name}</div>
                <p style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.78)', lineHeight: 1.5 }}>{FEATURED.growthEngine.line}</p>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 14, fontSize: 11, fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Explore Growth Engine <Arrow size={12} /></span>
              </div>
            </div>
          </Link>
          <div style={{ ...CARD_BASE, background: CF.mint, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
            <ChainfrenIcon color={CF.dark} style={{ width: '60%', maxHeight: 120 }} />
          </div>
        </div>
      </div>
    </section>
  )
}

function ProductsGrid() {
  return (
    <section id="products" style={{ maxWidth: 1480, margin: '0 auto', padding: '64px 16px 0', scrollMarginTop: 120 }}>
      <div style={{ padding: '0 8px 28px', maxWidth: 880 }}>
        <Eyebrow color={CF.muted}>The solutions</Eyebrow>
        <h2 style={{ fontSize: 'clamp(2rem, 4.2vw, 3.5rem)', fontWeight: 450, letterSpacing: '-0.025em', lineHeight: 1.05, color: CF.dark, marginTop: 12 }}>
          Four solutions. One outcome: ownership.
        </h2>
        <p style={{ fontSize: 17, color: CF.muted, lineHeight: 1.6, marginTop: 18, maxWidth: 780 }}>
          Same products, packaged for your world — self-serve if you want the keys, done-with-you if you want the crew, and a creator network when you need the people.
        </p>
      </div>
      <div style={{ display: 'grid', gap: 8, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))' }}>
        {PRODUCTS.map((p) => (
          <Link key={p.key} href={p.url} style={{ textDecoration: 'none' }}>
            <article className="pv-card" style={{ ...CARD_BASE, background: p.accent, padding: 0, display: 'flex', flexDirection: 'column', minHeight: 480 }}>
              <div style={{ padding: '26px 28px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <Eyebrow>Solution {p.n}</Eyebrow>
                  <div style={{ fontFamily: SERIF, fontWeight: 450, fontSize: 88, lineHeight: 0.85, color: CF.dark, letterSpacing: '-0.05em', marginTop: 6 }}>{p.n}</div>
                </div>
                <Fren pose={p.pose} colorA={CF.dark} colorB={p.accentB} sw={18} size={110} style={{ width: 110, height: 110, flexShrink: 0 }} />
              </div>
              <div style={{ padding: '20px 28px 28px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <h3 style={{ fontSize: 26, fontWeight: 450, color: CF.dark, lineHeight: 1.05, letterSpacing: '-0.015em', marginTop: 6, marginBottom: 6 }}>
                  {p.name}{p.nickname ? <span style={{ opacity: 0.55, fontSize: 18 }}> · {p.nickname}</span> : null}
                </h3>
                <p style={{ fontFamily: SERIF, fontStyle: 'italic', fontSize: 18, color: 'rgba(8,21,60,0.8)', lineHeight: 1.35, marginBottom: 16 }}>{p.outcome}</p>
                <p style={{ fontSize: 13, fontWeight: 450, letterSpacing: '0.02em', color: 'rgba(8,21,60,0.7)', lineHeight: 1.5, marginBottom: 20 }}>For: {p.audience}</p>
                <span style={{ marginTop: 'auto', display: 'inline-flex', alignItems: 'center', gap: 8, padding: '12px 22px', borderRadius: 9999, background: CF.dark, color: '#fff', fontSize: 12, fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', alignSelf: 'flex-start' }}>
                  Explore {p.name} <Arrow size={13} />
                </span>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </section>
  )
}

function Argument() {
  const lines = [
    { n: '01', lead: 'Creators already won the attention.', body: 'Their work fills the feeds and sets the culture. African music alone tops global charts. The paychecks haven’t caught up.' },
    { n: '02', lead: 'The platforms still own the upside.', body: 'They control the audience, the data, the reach, and the money. They change the rules when it suits them. You’re building on rented land.' },
    { n: '03', lead: 'Chainfren builds what platforms won’t.', body: 'A direct line to your audience. Payments that reach you directly. A clear way to leave with what is yours. We build products you keep.' },
  ]
  return (
    <section style={{ maxWidth: 1480, margin: '0 auto', padding: '64px 16px 0' }}>
      <div style={{ ...CARD_BASE, background: CF.white, padding: 'clamp(40px, 6vw, 80px) clamp(28px, 5vw, 72px)' }}>
        <Eyebrow color={CF.muted}>The argument</Eyebrow>
        <h2 style={{ fontSize: 'clamp(2rem, 4.5vw, 4rem)', fontWeight: 450, lineHeight: 1.05, letterSpacing: '-0.025em', color: CF.dark, margin: '20px 0 36px', maxWidth: 980 }}>Attention is not&nbsp;ownership.</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 32, marginBottom: 48 }}>
          {lines.map((l) => (
            <div key={l.n}>
              <div style={{ fontFamily: SERIF, fontSize: 32, color: CF.accent, lineHeight: 1, marginBottom: 12 }}>{l.n}</div>
              <p style={{ fontSize: 19, color: CF.dark, lineHeight: 1.3, fontWeight: 450, marginBottom: 10 }}>{l.lead}</p>
              <p style={{ fontSize: 15.5, color: CF.muted, lineHeight: 1.65 }}>{l.body}</p>
            </div>
          ))}
        </div>
        <div style={{ padding: '32px 40px', background: CF.dark, color: '#fff', borderRadius: 20, display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
          <div style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)', fontWeight: 450, lineHeight: 1.2, letterSpacing: '-0.015em', flex: '1 1 460px' }}>
            Attention is the raw material. <span style={{ color: CF.accent, fontStyle: 'italic' }}>Ownership</span> is the conversion.
          </div>
          <Link href="/thesis" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 12, fontWeight: 450, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#fff', textDecoration: 'none' }}>Read the thesis <Arrow size={12} /></Link>
        </div>
      </div>
    </section>
  )
}

function ForWhom() {
  const rows = SOLUTION_PERSONAS.map((p) => ({ tag: p.name, href: p.href, body: p.blurb, bg: p.accent, cta: p.key === 'creators' ? 'See the creator stack' : 'See the brand stack' }))
  return (
    <section style={{ maxWidth: 1480, margin: '0 auto', padding: '64px 16px 0' }}>
      <div style={{ padding: '0 8px 24px', maxWidth: 880 }}>
        <Eyebrow color={CF.muted}>Packaged for you</Eyebrow>
        <h2 style={{ fontSize: 'clamp(1.8rem, 3.6vw, 2.75rem)', fontWeight: 450, letterSpacing: '-0.02em', lineHeight: 1.1, color: CF.dark, marginTop: 12 }}>
          Not sure which solution you need? Start with who you are.
        </h2>
      </div>
      <div style={{ display: 'grid', gap: 8, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))' }}>
        {rows.map((r) => (
          <Link key={r.tag} href={r.href} style={{ textDecoration: 'none' }}>
            <div className="pv-card" style={{ ...CARD_BASE, background: r.bg, padding: 'clamp(28px, 4vw, 40px)', minHeight: 200, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <Eyebrow>For you</Eyebrow>
              <div>
                <h3 style={{ fontSize: 26, fontWeight: 500, color: CF.dark, letterSpacing: '-0.015em', margin: '12px 0 8px' }}>{r.tag}</h3>
                <p style={{ fontSize: 15, color: 'rgba(8,21,60,0.78)', lineHeight: 1.6, marginBottom: 16 }}>{r.body}</p>
                <span style={{ fontSize: 12, fontWeight: 500, color: CF.dark, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{r.cta} →</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

function NetworkAndStarFactor() {
  const cn = FEATURED.creatorNetwork
  return (
    <section style={{ maxWidth: 1480, margin: '0 auto', padding: '8px 16px 0' }}>
      <div className="pv-band" style={{ display: 'grid', gap: 8, gridTemplateColumns: '1.6fr 1fr' }}>
        <Link href={cn.href} style={{ textDecoration: 'none' }}>
          <div className="pv-card" style={{ ...CARD_BASE, background: CF.dark, color: '#fff', padding: 'clamp(28px, 4vw, 48px)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 300, backgroundImage: `radial-gradient(70% 70% at 92% 8%, ${CF.cyan}44, transparent 60%), radial-gradient(60% 60% at 0% 100%, ${CF.periwinkle}33, transparent 60%)` }}>
            <Eyebrow color={CF.cyan}>When you need creators</Eyebrow>
            <div>
              <h3 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.5rem)', fontWeight: 450, letterSpacing: '-0.02em', lineHeight: 1.08, margin: '14px 0 12px', maxWidth: 620 }}>Creator Network</h3>
              <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.8)', lineHeight: 1.6, maxWidth: 560, marginBottom: 20 }}>{cn.line}</p>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '13px 24px', borderRadius: 9999, background: '#fff', color: CF.dark, fontSize: 12.5, fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{cn.cta} <Arrow size={13} /></span>
            </div>
          </div>
        </Link>
        <StarFactorNotifyCard cardBase={CARD_BASE} cf={CF} />
      </div>
    </section>
  )
}

function FAQ() {
  // Same array the FAQPage schema is built from — the rendered questions and
  // the structured ones cannot drift apart.
  const qs = FAQ_ITEMS
  const [open, setOpen] = useState(0)
  return (
    <section style={{ maxWidth: 1480, margin: '0 auto', padding: '64px 16px 0' }}>
      <div className="pv-faq" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,2fr)', gap: 32 }}>
        <div style={{ padding: '8px 8px 0' }}>
          <Eyebrow color={CF.muted}>FAQ</Eyebrow>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', fontWeight: 450, letterSpacing: '-0.025em', lineHeight: 1.05, color: CF.dark, marginTop: 12 }}>Common questions.</h2>
        </div>
        <div style={{ ...CARD_BASE, background: CF.white, padding: '0 clamp(18px, 4vw, 32px)' }}>
          {qs.map((it, i) => {
            const isOpen = open === i
            return (
              <div key={i} style={{ borderBottom: i < qs.length - 1 ? '1.5px solid rgba(8,21,60,0.12)' : 'none' }}>
                <button onClick={() => setOpen(isOpen ? -1 : i)} style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', padding: 'clamp(18px,3vw,24px) 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, fontFamily: 'inherit' }}>
                  <span style={{ fontSize: 'clamp(1rem, 1.4vw, 1.2rem)', fontWeight: 450, color: CF.dark, lineHeight: 1.3, flex: 1 }}>{it.q}</span>
                  <span style={{ width: 30, height: 30, borderRadius: '50%', border: `2px solid ${CF.dark}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transform: isOpen ? 'rotate(45deg)' : 'rotate(0)', transition: 'transform 300ms cubic-bezier(0.22,1,0.36,1), background 200ms', background: isOpen ? CF.dark : CF.white, color: isOpen ? '#fff' : CF.dark }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                  </span>
                </button>
                <div style={{ display: 'grid', gridTemplateRows: isOpen ? '1fr' : '0fr', transition: 'grid-template-rows 400ms cubic-bezier(0.22,1,0.36,1)' }}>
                  <div style={{ overflow: 'hidden' }}><p style={{ fontSize: 15, color: CF.muted, lineHeight: 1.65, paddingBottom: 'clamp(18px,3vw,24px)', paddingRight: 'clamp(0px,4vw,48px)' }}>{it.a}</p></div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ClosingCTA() {
  return (
    <section id="contact" style={{ maxWidth: 1480, margin: '0 auto', padding: '64px 16px 0' }}>
      <div style={{ ...CARD_BASE, background: CF.dark, color: '#fff', padding: 'clamp(40px, 7vw, 96px) clamp(28px, 6vw, 80px)', backgroundImage: `radial-gradient(ellipse at 80% 20%, ${CF.accent}55, transparent 60%), radial-gradient(ellipse at 20% 100%, #3D1F73aa, transparent 60%)` }}>
        <Eyebrow color={CF.accent}>Ready when you are</Eyebrow>
        <h2 style={{ fontSize: 'clamp(2.25rem, 6vw, 5.5rem)', fontWeight: 450, lineHeight: 0.98, letterSpacing: '-0.03em', margin: '20px 0 32px', maxWidth: 1100 }}>
          Ready to build beyond <span style={{ fontStyle: 'italic', background: `linear-gradient(110deg, #fff 30%, ${CF.accent} 50%, #fff 70%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>rented platforms?</span>
        </h2>
        <p style={{ fontSize: 17, lineHeight: 1.65, color: 'rgba(255,255,255,0.82)', maxWidth: 720, marginBottom: 40 }}>
          Tell us what you’re building. We’ll match you to the right solution and give you a scope and price. The form takes 60 seconds. If we’re not the right team, we’ll point you to who is.
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button onClick={openContact} style={{ padding: '16px 32px', borderRadius: 9999, background: CF.ctaGrad, border: '2px solid transparent', color: CF.primary, fontFamily: 'inherit', fontSize: 14, fontWeight: 450, letterSpacing: '0.06em', textTransform: 'uppercase', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 10 }}>Tell us what you’re building <Arrow /></button>
        </div>
      </div>
    </section>
  )
}

export default function ProductsOverview() {
  const [contactOpen, setContactOpen] = useState(false)
  React.useEffect(() => {
    const h = () => setContactOpen(true)
    window.addEventListener('cf:open-contact', h)
    return () => window.removeEventListener('cf:open-contact', h)
  }, [])
  return (
    <div style={{ background: '#F5F4EE', color: CF.dark, minHeight: '100vh', fontFamily: 'var(--font-inter), "Inter Display", "Inter", Inter Fallback, sans-serif' }}>
      <SchemaScript schema={schema} />
      <style dangerouslySetInnerHTML={{ __html: `
        @media (hover: hover) and (pointer: fine) { .pv-card:hover { transform: translateY(-6px); } }
        @media (max-width: 900px) {
          .pv-hero { grid-template-columns: 1fr !important; }
          .pv-hero-main, .pv-hero-side { grid-column: 1 / -1 !important; }
        }
        @media (max-width: 820px) { .pv-band { grid-template-columns: 1fr !important; } }
        @media (max-width: 760px) { .pv-faq { grid-template-columns: 1fr !important; } }
      ` }} />
      <SiteHeader accent={CF.accent} badgeLabel="Products" cta={{ label: 'Tell us what you\'re building', onClick: () => setContactOpen(true) }} />
      <main style={{ paddingBottom: 8 }}>
        <Hero />
        <ProductsGrid />
        <Argument />
        <ForWhom />
        <NetworkAndStarFactor />
        <FAQ />
        <ClosingCTA />
        <SiteFooter />
      </main>
      <AgencyContactModal open={contactOpen} onClose={() => setContactOpen(false)} accent={CF.accent} />
    </div>
  )
}
