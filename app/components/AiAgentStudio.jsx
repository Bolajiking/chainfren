'use client'
import React, { useRef, useState } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import {
  Sparkles, Megaphone, Workflow, LineChart, Check, ArrowRight, Zap,
  Fingerprint, Bot, Network, Repeat, Users, Radio, Target, Coins, Gauge,
  X, Mic, ShoppingCart, Building2, Users2,
} from 'lucide-react'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import SolutionLeadModal from './SolutionLeadModal'
import { Fren } from './Frens'
import SolutionFrenAnimated from './SolutionFrenAnimated'
import { CF, solutionByKey } from '../config/stack'
import { TIERS } from '../config/aiAgentStudio'
import { SOLUTION_CONTENT } from '../config/solutionsContent'

const SOL = solutionByKey('ai-agents')
const ACCENT = SOL.accent // lavender #A6E1FA
const ACCENT_B = SOL.accentB // electric #40ACFF
const EASE = [0.22, 1, 0.36, 1]
const SERIF = 'Georgia, "Times New Roman", serif'
const cardBase = { borderRadius: 26, border: `2px solid ${CF.dark}`, position: 'relative', overflow: 'hidden' }

function Reveal({ children, delay = 0, y = 32, style, className }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div ref={ref} className={className} style={style} initial={{ opacity: 0, y }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay, ease: EASE }}>
      {children}
    </motion.div>
  )
}
function Eyebrow({ children, color = CF.dark }) {
  return <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color }}>{children}</span>
}

// ── Content ─────────────────────────────────────────────────────────────
const STATS = [
  ['4', 'Modules, switched on as you need them'],
  ['Free', 'Diagnostic to start'],
  ['2wk', 'Fixed-price Sprint'],
  ['1', 'Brand-locked model per client'],
]

const TENSION = [
  { icon: Users, title: 'You are the whole team', detail: 'Product, marketing, community and ops are all one person. That ceiling is why most creators and brands plateau.', bg: '#E6D9FF' },
  { icon: Radio, title: 'Feeds that never stop', detail: 'Every platform wants a different format, every day. Miss a week and the algorithm moves on.', bg: '#D9ECFF' },
  { icon: Target, title: 'Content you can’t measure', detail: 'Content goes out, the invoice comes in, and nobody can say which pieces worked.', bg: '#FFE8CF' },
]

export const MODULES = [
  {
    icon: Sparkles, n: '01', name: 'AI Content Engine', tag: 'Always-on creative supply',
    line: 'A steady supply of on-brand content, without waiting on a shoot.',
    bg: ACCENT,
    points: [
      'Product & lifestyle visuals, UGC-style video ads, meme & culture content, campaign and packaging mockups',
      'A brand-locked model for each client, so the work looks like yours',
      'An always-on pipeline that repurposes one idea into weeks of posts, clips, and formats',
      'Localized variants across markets, languages, and dialects',
    ],
  },
  {
    icon: Megaphone, n: '02', name: 'AI Distribution', tag: 'Automated reach',
    line: 'Agents publish, schedule and cross-post inside the limits you approve. Owned AI personas and WhatsApp or Telegram activation extend your reach.',
    bg: CF.periwinkle,
    points: [
      'Agents that publish, schedule and cross-post within your rules',
      'A route into the Creator Network when you want people as well',
      'WhatsApp / Telegram and community activation, native TikTok / IG / X pushes',
      'AI personas made for your brand',
    ],
  },
  {
    icon: Workflow, n: '03', name: 'Automation', tag: 'The repeat work, handled',
    line: 'Agents answer, sort and follow up, so fewer enquiries wait on a person.',
    bg: CF.mint,
    points: [
      'Lead replies and follow-up, WhatsApp order flows, comment and message handling',
      'Contact details saved to a list you keep, with consent',
      'Stablecoin payments inside the flow',
    ],
  },
  {
    icon: LineChart, n: '04', name: 'Intelligence & Measurement', tag: 'The proof',
    line: 'One dashboard shows what was published and how it performed.',
    bg: CF.lime,
    points: [
      'Reach, engagement and cost per asset, plus sales data when you share it',
      'Trend tracking that feeds the next round of content',
      'Results improve your own model, and stay with your account',
    ],
  },
]

const MOAT = [
  { icon: Fingerprint, title: 'A model that’s only yours', d: 'We train a brand-locked model on your voice, style and rules. You approve what ships.' },
  { icon: Bot, title: 'Personas you own', d: 'AI personas made for your brand, and yours to keep.' },
  { icon: Network, title: 'Creators when you need them', d: 'Some jobs need a person. We bring in vetted creators from our Creator Network when yours does.' },
  { icon: Gauge, title: 'A model that keeps learning', d: 'Your model improves with every campaign you run. We do not use your data for another client without your consent.' },
]

const STEPS = [
  { n: '01', t: 'Audit', d: 'A free diagnostic. We watch how the work happens and find where time and money leak.' },
  { n: '02', t: 'Optimize', d: 'We cut the steps nobody needs, and recommend tools you can buy before we build anything.' },
  { n: '03', t: 'Automate', d: 'Agents take on content, publishing and follow-up, inside the limits you approve.' },
  { n: '04', t: 'Measure', d: 'One dashboard shows what was published and how it performed.' },
  { n: '05', t: 'Improve', d: 'We adjust against the numbers each month, and your model improves with them.' },
]

// FAQ lives in solutionsContent.js so the rendered list and the FAQPage
// JSON-LD are the same array.
const FAQS = SOLUTION_CONTENT['ai-agents'].faq

// The Studio competes against ways of working, not against a named SaaS —
// so the comparison is by category. Rows where an alternative genuinely
// matches are marked as such.
const COMPARE = [
  { f: 'Produces content for you', v: [true, true, true, true] },
  { f: 'Publishes it for you', v: [true, false, false, false] },
  { f: 'Runs without someone posting by hand', v: [true, false, true, false] },
  { f: 'A model locked to your brand', v: [true, false, false, false] },
  { f: 'Connects to a vetted creator network', v: [true, false, false, false] },
  { f: 'Performance reporting included', v: [true, true, false, true] },
  { f: 'Scales output without new headcount', v: [true, false, true, false] },
  { f: 'Free diagnostic before you commit', v: [true, false, false, false] },
]

const SEGMENTS = [
  { icon: Mic, title: 'Creators & public figures', line: 'Publish like a team of five without hiring one, and stay recognisably yourself.', bg: CF.lavender },
  { icon: ShoppingCart, title: 'Consumer & FMCG brands', line: 'Fresh content for every product, season and market.', bg: CF.cyan },
  { icon: Building2, title: 'Growing companies', line: 'Agents carry the repeat work while your team does the work only people can do.', bg: CF.mint },
  { icon: Users2, title: 'Communities & fan bases', line: 'Moderation, onboarding and campaigns in your voice.', bg: CF.lime },
]

// ── Hero ────────────────────────────────────────────────────────────────
function Hero({ onSales, onEarly }) {
  return (
    <section style={{ maxWidth: 1480, margin: '0 auto', padding: '20px 16px 0' }}>
      <div className="ai-hero" style={{ ...cardBase, background: CF.dark, color: '#fff', padding: 'clamp(32px, 5vw, 64px)',
        display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 32, alignItems: 'center',
        backgroundImage: `radial-gradient(ellipse at 85% 12%, ${ACCENT_B}44, transparent 55%), radial-gradient(ellipse at 6% 100%, ${ACCENT}2e, transparent 55%)` }}>
        <div>
          <nav style={{ fontSize: 12, letterSpacing: '0.02em', color: 'rgba(255,255,255,0.6)', marginBottom: 18 }}>
            <Link href="/products" style={{ color: 'inherit', textDecoration: 'none' }}>Solutions</Link>
            <span style={{ margin: '0 8px', opacity: 0.5 }}>›</span>
            <span style={{ color: '#fff' }}>AI Studio</span>
          </nav>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 20 }}>
            <Eyebrow color={ACCENT}>AI Studio</Eyebrow>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '5px 12px', borderRadius: 9999, border: `1.5px solid ${ACCENT}`, color: ACCENT, fontSize: 10.5, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              <Zap size={12} /> Early access
            </span>
          </div>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}
            style={{ fontSize: 'clamp(2.5rem, 5.4vw, 4.75rem)', fontWeight: 500, lineHeight: 0.98, letterSpacing: '-0.03em', margin: 0 }}>
            Scale your presence,<br />not your <span style={{ fontStyle: 'italic', background: `linear-gradient(110deg, #fff 30%, ${ACCENT_B} 55%, #fff 80%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>overhead.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
            style={{ fontSize: 'clamp(16px, 1.9vw, 20px)', lineHeight: 1.55, color: 'rgba(255,255,255,0.82)', maxWidth: 640, marginTop: 24 }}>
            AI Studio builds the <strong style={{ color: '#fff' }}>agents and content pipelines</strong> that raise your output without raising your headcount. They create, publish and report inside the limits you approve.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3, ease: EASE }} style={{ display: 'flex', gap: 12, marginTop: 32, flexWrap: 'wrap' }}>
            <button onClick={onSales} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '15px 30px', borderRadius: 9999, background: ACCENT, color: CF.dark, border: `2px solid ${ACCENT}`, cursor: 'pointer', fontFamily: 'inherit', fontSize: 13.5, fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Book your free diagnostic <ArrowRight size={16} /></button>
            <button onClick={onEarly} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '15px 28px', borderRadius: 9999, background: 'transparent', color: '#fff', border: '2px solid rgba(255,255,255,0.4)', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13.5, fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Request access</button>
          </motion.div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} style={{ marginTop: 28, fontSize: 14, color: 'rgba(255,255,255,0.6)' }}>
            <strong style={{ color: '#fff' }}>Culture in, distribution out.</strong>
          </motion.p>
        </div>
        <motion.div className="ai-hero-art" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
          style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
          <span style={{ position: 'absolute', width: '78%', aspectRatio: '1', borderRadius: '50%', background: `radial-gradient(circle, ${ACCENT_B}55, transparent 70%)`, filter: 'blur(12px)' }} />
          <SolutionFrenAnimated id="ai-agents" color={ACCENT} sub={ACCENT_B} label="AI Studio" style={{ width: 'min(360px, 60vw)', aspectRatio: '1', position: 'relative' }} />
        </motion.div>
      </div>
    </section>
  )
}

export default function AiAgentStudio() {
  const [modal, setModal] = useState({ open: false, variant: 'sales' })
  const [faqOpen, setFaqOpen] = useState(0)
  const openSales = () => setModal({ open: true, variant: 'sales' })
  const openEarly = () => setModal({ open: true, variant: 'access' })

  return (
    <div style={{ background: '#F5F4EE', color: CF.dark, minHeight: '100vh', fontFamily: 'var(--font-inter), "Inter Display", "Inter", Inter Fallback, sans-serif' }}>
      <style dangerouslySetInnerHTML={{ __html: `
        .ai-card-hover { transition: transform 300ms cubic-bezier(0.22,1,0.36,1); }
        @media (hover: hover) and (pointer: fine) { .ai-card-hover:hover { transform: translateY(-4px); } }
        @media (max-width: 860px){ .ai-hero { grid-template-columns: 1fr !important; } .ai-hero-art { order: -1; } }
        @media (max-width: 760px){ .ai-faq { grid-template-columns: 1fr !important; } .ai-get { grid-template-columns: 1fr !important; } .ai-modules { grid-template-columns: 1fr !important; } }
        @media (max-width: 560px){ .ai-stats { grid-template-columns: repeat(2, 1fr) !important; } .ai-stats > div:nth-child(3){ border-left: none !important; } }
        .ai-compare-scroll::-webkit-scrollbar { height: 6px; }
      ` }} />
      <SiteHeader accent={ACCENT} badgeLabel="Products" cta={{ label: 'Tell us what you\'re building', onClick: openSales }} />

      <main style={{ paddingBottom: 8 }}>
        <Hero onSales={openSales} onEarly={openEarly} />

        {/* Definitional (GEO) */}
        <section style={{ maxWidth: 1480, margin: '0 auto', padding: '8px 16px 0' }}>
          <Reveal>
            <div style={{ ...cardBase, background: CF.white, padding: 'clamp(24px, 3vw, 40px)', marginTop: 8 }}>
              <p style={{ fontSize: 'clamp(1.6rem, 3.4vw, 2.6rem)', fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.16, color: CF.dark }}>
                <span style={{ fontStyle: 'italic', color: ACCENT_B }}>AI-native machine</span> for creators, brands, and consumer companies.
              </p>
              <p style={{ fontSize: 'clamp(13px, 1.4vw, 15.5px)', fontWeight: 500, letterSpacing: '0.01em', color: CF.muted, marginTop: 16, maxWidth: 900, lineHeight: 1.6 }}>
                Make more, publish more and answer faster with the team you already have.
              </p>
            </div>
          </Reveal>
        </section>

        {/* Stats bar */}
        <section style={{ maxWidth: 1480, margin: '0 auto', padding: '8px 16px 0' }}>
          <Reveal>
            <div style={{ ...cardBase, background: CF.dark, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }} className="ai-stats">
              {STATS.map(([v, l], i) => (
                <div key={l} style={{ padding: 'clamp(22px, 3vw, 34px) 16px', textAlign: 'center', borderLeft: i ? '1px solid rgba(255,255,255,0.12)' : 'none' }}>
                  <div style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 600, color: '#fff' }}>{v}</div>
                  <div style={{ fontSize: 11.5, letterSpacing: '0.07em', textTransform: 'uppercase', fontWeight: 500, color: ACCENT, marginTop: 6 }}>{l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* The tension */}
        <section style={{ maxWidth: 1480, margin: '0 auto', padding: '64px 16px 0' }}>
          <Reveal><div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center', marginBottom: 40 }}>
            <Eyebrow color={CF.coral}>The tension</Eyebrow>
            <h2 style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.05, color: CF.dark, marginTop: 12 }}>Your output shouldn’t depend on you doing everything.</h2>
            <p style={{ fontSize: 16.5, color: CF.muted, lineHeight: 1.6, marginTop: 16 }}>Most creators and brands hit the same three walls. Agents can carry much of that work.</p>
          </div></Reveal>
          <div style={{ display: 'grid', gap: 8, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))' }}>
            {TENSION.map((p, i) => {
              const Icon = p.icon
              return (
                <Reveal key={p.title} delay={i * 0.08}>
                  <div className="ai-card-hover" style={{ ...cardBase, background: p.bg, padding: '30px 28px', height: '100%' }}>
                    <div style={{ width: 46, height: 46, borderRadius: 13, background: '#fff', border: `2px solid ${CF.dark}`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}><Icon size={21} color={CF.dark} /></div>
                    <h3 style={{ fontSize: 18, fontWeight: 600, color: CF.dark, marginBottom: 8 }}>{p.title}</h3>
                    <p style={{ fontSize: 14, color: 'rgba(8,21,60,0.72)', lineHeight: 1.6 }}>{p.detail}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
          <Reveal delay={0.2}><p style={{ textAlign: 'center', fontSize: 20, fontWeight: 600, color: CF.dark, marginTop: 40 }}>There’s a better way to work. <span style={{ color: ACCENT_B }}>We built the machine.</span></p></Reveal>
        </section>

        {/* The engine — four modules */}
        <section id="engine" style={{ maxWidth: 1480, margin: '0 auto', padding: '64px 16px 0', scrollMarginTop: 140 }}>
          <Reveal><div style={{ maxWidth: 760, marginBottom: 40 }}>
            <Eyebrow color={CF.indigo}>The machine</Eyebrow>
            <h2 style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.05, color: CF.dark, marginTop: 12 }}>One machine. Four modules.</h2>
            <p style={{ fontSize: 16.5, color: CF.muted, lineHeight: 1.6, marginTop: 16 }}>Start with the module that removes the most work, and switch on the others when you need them.</p>
          </div></Reveal>
          <div className="ai-modules" style={{ display: 'grid', gap: 8, gridTemplateColumns: 'repeat(2, 1fr)' }}>
            {MODULES.map((m, i) => {
              const Icon = m.icon
              return (
                <Reveal key={m.n} delay={i * 0.07}>
                  <div className="ai-card-hover" style={{ ...cardBase, background: m.bg, padding: 'clamp(28px, 3.4vw, 40px)', height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                      <div style={{ width: 50, height: 50, borderRadius: 14, background: '#fff', border: `2px solid ${CF.dark}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon size={23} color={CF.dark} /></div>
                      <span style={{ fontFamily: SERIF, fontSize: 34, fontWeight: 400, color: 'rgba(8,21,60,0.35)', lineHeight: 1 }}>{m.n}</span>
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(8,21,60,0.55)' }}>{m.tag}</span>
                    <h3 style={{ fontSize: 'clamp(1.4rem, 2.2vw, 1.85rem)', fontWeight: 600, color: CF.dark, letterSpacing: '-0.02em', margin: '8px 0 10px' }}>{m.name}</h3>
                    <p style={{ fontSize: 15.5, color: 'rgba(8,21,60,0.8)', lineHeight: 1.55, marginBottom: 20 }}>{m.line}</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 11, marginTop: 'auto', paddingTop: 20, borderTop: `2px solid ${CF.dark}18` }}>
                      {m.points.map((pt) => (
                        <div key={pt} style={{ display: 'flex', gap: 11, alignItems: 'flex-start' }}>
                          <span style={{ width: 20, height: 20, borderRadius: '50%', background: '#fff', border: `2px solid ${CF.dark}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}><Check size={11} color={CF.dark} /></span>
                          <span style={{ fontSize: 14, color: CF.dark, lineHeight: 1.5 }}>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </section>

        {/* Compare */}
        <section id="compare" style={{ maxWidth: 1080, margin: '0 auto', padding: '64px 16px 0', scrollMarginTop: 140 }}>
          <Reveal><div style={{ textAlign: 'center', marginBottom: 32 }}>
            <Eyebrow color={CF.indigo}>Compare</Eyebrow>
            <h2 style={{ fontSize: 'clamp(1.9rem, 4vw, 3rem)', fontWeight: 500, letterSpacing: '-0.02em', color: CF.dark, marginTop: 12 }}>An agency, a tool, or a hire?</h2>
          </div></Reveal>
          <Reveal delay={0.1}>
            <p className="cf-compare-hint">Swipe to compare <span aria-hidden="true">→</span></p>
            <div className="cf-compare ai-compare-scroll" tabIndex={0} role="region" aria-label="Comparison table" style={{ ...cardBase, background: CF.white, overflowX: 'auto' }}>
              <div style={{ minWidth: 640 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr repeat(4, minmax(86px, 112px))', background: ACCENT, borderBottom: `2px solid ${CF.dark}` }}>
                  <div style={{ padding: '14px 18px', fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: CF.dark }}>Feature</div>
                  {['Chainfren', 'Agency', 'AI tool', 'In-house'].map((p) => (
                    <div key={p} style={{ padding: '14px 8px', textAlign: 'center', fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: CF.dark, borderLeft: `1px solid ${CF.dark}22` }}>{p}</div>
                  ))}
                </div>
                {COMPARE.map((row, i) => (
                  <div key={row.f} style={{ display: 'grid', gridTemplateColumns: '1fr repeat(4, minmax(86px, 112px))', background: i % 2 ? '#FAFAFA' : '#fff', borderBottom: i < COMPARE.length - 1 ? `1px solid ${CF.dark}15` : 'none' }}>
                    <div style={{ padding: '13px 18px', fontSize: 14, fontWeight: 500, color: CF.dark }}>{row.f}</div>
                    {row.v.map((val, j) => (
                      <div key={j} style={{ padding: '13px 8px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderLeft: `1px solid ${CF.dark}10` }}>
                        {val ? <span style={{ width: 24, height: 24, borderRadius: '50%', background: CF.mint, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><Check size={14} color={CF.dark} /></span> : <X size={16} color={CF.dim} />}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <p style={{ textAlign: 'center', marginTop: 14, fontSize: 12, color: CF.muted, maxWidth: 720, marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.5 }}>
              Compared by category, on what each option typically offers. Individual providers differ. Where an alternative matches, we mark it.
            </p>
          </Reveal>
          <Reveal delay={0.15}><div style={{ textAlign: 'center', marginTop: 28 }}>
            <button onClick={openSales} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 28px', borderRadius: 9999, background: CF.dark, color: '#fff', border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Book your free diagnostic <ArrowRight size={15} /></button>
          </div></Reveal>
        </section>

        {/* Dual framing — for consumer & FMCG brands */}
        <section style={{ maxWidth: 1480, margin: '0 auto', padding: '64px 16px 0' }}>
          <Reveal>
            <div style={{ ...cardBase, background: CF.dark, color: '#fff', padding: 'clamp(32px, 5vw, 64px)',
              display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 32, alignItems: 'center',
              backgroundImage: `radial-gradient(70% 80% at 92% 12%, ${ACCENT_B}3a, transparent 60%), radial-gradient(60% 70% at 4% 100%, ${ACCENT}26, transparent 60%)` }} className="ai-hero">
              <div>
                <Eyebrow color={ACCENT}>For consumer & FMCG brands</Eyebrow>
                <h2 style={{ fontSize: 'clamp(1.9rem, 4vw, 3.1rem)', fontWeight: 500, letterSpacing: '-0.025em', lineHeight: 1.05, margin: '14px 0 16px' }}>
                  Culture in. <span style={{ fontStyle: 'italic', color: ACCENT }}>Distribution out.</span>
                </h2>
                <p style={{ fontSize: 16.5, color: 'rgba(255,255,255,0.82)', lineHeight: 1.6, maxWidth: 620, marginBottom: 20 }}>
                  Consumer brands need fresh content for every product, season and market. AI Studio keeps that supply moving, on brand, in the languages your customers speak.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 26 }}>
                  {[
                    'Reach and engagement in one report, with sales data when you share it',
                    'Creators from our network, when you want people as well as machines',
                    'Stablecoin settlement across borders, if you want it',
                  ].map((b) => (
                    <div key={b} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                      <span style={{ width: 20, height: 20, borderRadius: '50%', background: ACCENT, border: `2px solid ${ACCENT}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}><Check size={12} color={CF.dark} /></span>
                      <span style={{ fontSize: 14.5, color: 'rgba(255,255,255,0.9)' }}>{b}</span>
                    </div>
                  ))}
                </div>
                <button onClick={openSales} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 28px', borderRadius: 9999, background: ACCENT, color: CF.dark, border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Tell us what you&apos;re building <ArrowRight size={15} /></button>
              </div>
              <div className="ai-hero-art" style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
                <span style={{ position: 'absolute', width: '76%', aspectRatio: '1', borderRadius: '50%', background: `radial-gradient(circle, ${ACCENT}44, transparent 70%)`, filter: 'blur(14px)' }} />
                <Fren pose="arrow" colorA={ACCENT} colorB={ACCENT_B} sw={20} size={300} style={{ width: 'min(320px, 40vw)', height: 'auto', position: 'relative' }} />
              </div>
            </div>
          </Reveal>
        </section>

        {/* The ladder — three tiers */}
        <section id="pricing" style={{ maxWidth: 1480, margin: '0 auto', padding: '64px 16px 0', scrollMarginTop: 140 }}>
          <Reveal><div style={{ maxWidth: 780, margin: '0 auto', textAlign: 'center', marginBottom: 40 }}>
            <Eyebrow color={CF.indigo}>The ladder</Eyebrow>
            <h2 style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.05, color: CF.dark, marginTop: 12 }}>One system. Switch on as much as you need.</h2>
            <p style={{ fontSize: 16.5, color: CF.muted, lineHeight: 1.6, marginTop: 16 }}>Start with a free diagnostic. Then choose a fixed-price Sprint or a monthly plan. We never charge by the hour.</p>
          </div></Reveal>
          <div style={{ display: 'grid', gap: 8, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', alignItems: 'stretch' }}>
            {TIERS.map((t, i) => {
              const hero = t.flagship
              return (
                <Reveal key={t.name} delay={i * 0.08}>
                  <div style={{ ...cardBase, background: hero ? CF.dark : (i === 0 ? CF.white : ACCENT), color: hero ? '#fff' : CF.dark, padding: 'clamp(28px, 3.4vw, 40px)', height: '100%', display: 'flex', flexDirection: 'column',
                    backgroundImage: hero ? `radial-gradient(80% 60% at 85% 8%, ${ACCENT_B}44, transparent 60%)` : 'none' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                      <Eyebrow color={hero ? ACCENT : 'rgba(8,21,60,0.55)'}>{t.kind}</Eyebrow>
                      {t.free && <span style={{ padding: '3px 10px', borderRadius: 9999, background: CF.mint, color: CF.dark, fontSize: 9.5, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>No cost</span>}
                    </div>
                    <h3 style={{ fontSize: 'clamp(1.6rem, 2.6vw, 2.1rem)', fontWeight: 600, letterSpacing: '-0.02em', color: hero ? '#fff' : CF.dark, marginBottom: 10 }}>{t.name}</h3>
                    <p style={{ fontSize: 15, color: hero ? 'rgba(255,255,255,0.8)' : 'rgba(8,21,60,0.75)', lineHeight: 1.55, marginBottom: 22 }}>{t.line}</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 26 }}>
                      {t.points.map((pt) => (
                        <div key={pt} style={{ display: 'flex', gap: 11, alignItems: 'flex-start' }}>
                          <span style={{ width: 20, height: 20, borderRadius: '50%', background: hero ? ACCENT : '#fff', border: `2px solid ${hero ? ACCENT : CF.dark}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}><Check size={11} color={CF.dark} /></span>
                          <span style={{ fontSize: 14, color: hero ? 'rgba(255,255,255,0.92)' : CF.dark, lineHeight: 1.5 }}>{pt}</span>
                        </div>
                      ))}
                    </div>
                    <button onClick={() => setModal({ open: true, variant: t.variant })} style={{ marginTop: 'auto', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '14px 24px', borderRadius: 9999, background: hero ? ACCENT : CF.dark, color: hero ? CF.dark : '#fff', border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 12.5, fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{t.cta} <ArrowRight size={14} /></button>
                  </div>
                </Reveal>
              )
            })}
          </div>
          <Reveal delay={0.2}><div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 22, color: CF.muted, fontSize: 13.5 }}>
            <Coins size={15} /> Stablecoin settlement is available.
          </div></Reveal>
        </section>

        {/* How we work */}
        <section style={{ maxWidth: 1480, margin: '0 auto', padding: '64px 16px 0' }}>
          <Reveal><div style={{ maxWidth: 760, marginBottom: 40 }}>
            <Eyebrow color={CF.indigo}>How we work</Eyebrow>
            <h2 style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.05, color: CF.dark, marginTop: 12 }}>We audit before we automate.</h2>
            <p style={{ fontSize: 16.5, color: CF.muted, lineHeight: 1.6, marginTop: 16 }}>Automating a bloated process makes the bloat run faster. So we cut the waste first.</p>
          </div></Reveal>
          <div style={{ display: 'grid', gap: 8, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))' }}>
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.06}>
                <div className="ai-card-hover" style={{ ...cardBase, background: CF.white, padding: '26px 24px', height: '100%' }}>
                  <span style={{ fontFamily: SERIF, fontSize: 30, color: ACCENT_B, lineHeight: 1 }}>{s.n}</span>
                  <h3 style={{ fontSize: 17, fontWeight: 600, color: CF.dark, margin: '14px 0 8px' }}>{s.t}</h3>
                  <p style={{ fontSize: 13.5, color: CF.muted, lineHeight: 1.6 }}>{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* The moat */}
        <section style={{ maxWidth: 1480, margin: '0 auto', padding: '64px 16px 0' }}>
          <Reveal><div style={{ maxWidth: 780, margin: '0 auto', textAlign: 'center', marginBottom: 40 }}>
            <Eyebrow color={CF.indigo}>Why AI Studio</Eyebrow>
            <h2 style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.05, color: CF.dark, marginTop: 12 }}>Built around your brand.</h2>
            <p style={{ fontSize: 16.5, color: CF.muted, lineHeight: 1.6, marginTop: 16 }}>Four things you get that a general AI tool does not give you.</p>
          </div></Reveal>
          <div style={{ display: 'grid', gap: 8, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))' }}>
            {MOAT.map((m, i) => {
              const Icon = m.icon
              return (
                <Reveal key={m.title} delay={i * 0.07}>
                  <div className="ai-card-hover" style={{ ...cardBase, background: CF.white, padding: '30px 26px', height: '100%' }}>
                    <div style={{ width: 46, height: 46, borderRadius: 13, background: ACCENT, border: `2px solid ${CF.dark}`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}><Icon size={21} color={CF.dark} /></div>
                    <h3 style={{ fontSize: 17.5, fontWeight: 600, color: CF.dark, marginBottom: 8, letterSpacing: '-0.01em' }}>{m.title}</h3>
                    <p style={{ fontSize: 14, color: CF.muted, lineHeight: 1.6 }}>{m.d}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </section>

        {/* Who it's for */}
        <section id="who" style={{ maxWidth: 1480, margin: '0 auto', padding: '64px 16px 0', scrollMarginTop: 140 }}>
          <Reveal><div style={{ maxWidth: 780, margin: '0 auto', textAlign: 'center', marginBottom: 40 }}>
            <Eyebrow color={CF.indigo}>Who it’s for</Eyebrow>
            <h2 style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.05, color: CF.dark, marginTop: 12 }}>Built for anyone outnumbered by their own output.</h2>
            <p style={{ fontSize: 16.5, color: CF.muted, lineHeight: 1.6, marginTop: 16 }}>If the work is growing faster than the team, this is the gap it closes.</p>
          </div></Reveal>
          <div style={{ display: 'grid', gap: 8, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))' }}>
            {SEGMENTS.map((sg, i) => {
              const Icon = sg.icon
              return (
                <Reveal key={sg.title} delay={i * 0.05}>
                  <div className="ai-card-hover" style={{ ...cardBase, background: sg.bg, padding: '26px 26px', height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ width: 42, height: 42, borderRadius: 12, background: '#fff', border: `2px solid ${CF.dark}`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}><Icon size={20} color={CF.dark} /></div>
                    <h3 style={{ fontSize: 20, fontWeight: 600, color: CF.dark, marginBottom: 6 }}>{sg.title}</h3>
                    <p style={{ fontSize: 14, color: 'rgba(8,21,60,0.78)', lineHeight: 1.5 }}>{sg.line}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </section>

        {/* Candor — the house pre-revenue proof block (copy doctrine, Adoption 1). */}
        <section style={{ maxWidth: 1080, margin: '0 auto', padding: '64px 16px 0' }}>
          <Reveal>
            <div style={{ ...cardBase, background: ACCENT, padding: 'clamp(32px, 5vw, 56px)', textAlign: 'center' }}>
              <Eyebrow color={CF.dark}>Building in the open</Eyebrow>
              <p style={{ fontSize: 'clamp(1.2rem, 2.6vw, 1.75rem)', fontWeight: 500, letterSpacing: '-0.01em', lineHeight: 1.3, color: CF.dark, marginTop: 14, maxWidth: 760, marginLeft: 'auto', marginRight: 'auto' }}>
                Early access, open to first clients. When we have real numbers, we&apos;ll publish them. No invented ones.
              </p>
            </div>
          </Reveal>
        </section>

        {/* FAQ */}
        <section id="faq" style={{ maxWidth: 1480, margin: '0 auto', padding: '64px 16px 0', scrollMarginTop: 140 }}>
          <div className="ai-faq" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,2fr)', gap: 32 }}>
            <Reveal><div style={{ padding: '8px 8px 0' }}>
              <Eyebrow color={CF.indigo}>FAQ</Eyebrow>
              <h2 style={{ fontSize: 'clamp(1.9rem, 3.5vw, 3rem)', fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.05, color: CF.dark, marginTop: 12 }}>Frequently asked questions.</h2>
            </div></Reveal>
            <Reveal delay={0.1}>
              <div style={{ ...cardBase, background: CF.white, padding: '0 clamp(18px, 4vw, 32px)' }}>
                {FAQS.map((it, i) => {
                  const isOpen = faqOpen === i
                  return (
                    <div key={i} style={{ borderBottom: i < FAQS.length - 1 ? '1.5px solid rgba(8,21,60,0.12)' : 'none' }}>
                      <button onClick={() => setFaqOpen(isOpen ? -1 : i)} style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', padding: 'clamp(18px,3vw,22px) 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, fontFamily: 'inherit' }}>
                        <span style={{ fontSize: 'clamp(0.95rem, 1.4vw, 1.1rem)', fontWeight: 600, color: CF.dark, lineHeight: 1.3, flex: 1 }}>{it.q}</span>
                        <span style={{ width: 30, height: 30, borderRadius: '50%', border: `2px solid ${CF.dark}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transform: isOpen ? 'rotate(45deg)' : 'rotate(0)', transition: 'transform 300ms cubic-bezier(0.22,1,0.36,1), background 200ms', background: isOpen ? CF.dark : CF.white, color: isOpen ? '#fff' : CF.dark }}>
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                        </span>
                      </button>
                      <div style={{ display: 'grid', gridTemplateRows: isOpen ? '1fr' : '0fr', transition: 'grid-template-rows 400ms cubic-bezier(0.22,1,0.36,1)' }}>
                        <div style={{ overflow: 'hidden' }}><p style={{ fontSize: 14.5, color: CF.muted, lineHeight: 1.65, paddingBottom: 'clamp(18px,3vw,22px)', paddingRight: 'clamp(0px,4vw,48px)' }}>{it.a}</p></div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Final CTA */}
        <section id="get-started" style={{ maxWidth: 1480, margin: '0 auto', padding: '64px 16px 0', scrollMarginTop: 140 }}>
          <Reveal>
            <div style={{ ...cardBase, background: CF.dark, color: '#fff', padding: 'clamp(40px, 7vw, 96px) clamp(28px, 6vw, 80px)',
              backgroundImage: `radial-gradient(ellipse at 80% 20%, ${ACCENT_B}55, transparent 60%), radial-gradient(ellipse at 20% 100%, ${ACCENT}30, transparent 60%)` }}>
              <Eyebrow color={ACCENT}>Ready when you are</Eyebrow>
              <h2 style={{ fontSize: 'clamp(2.25rem, 6vw, 5rem)', fontWeight: 500, lineHeight: 0.98, letterSpacing: '-0.03em', margin: '20px 0 28px', maxWidth: 1000 }}>
                Ready to raise your <span style={{ fontStyle: 'italic', color: ACCENT }}>output?</span>
              </h2>
              <p style={{ fontSize: 17, lineHeight: 1.6, color: 'rgba(255,255,255,0.82)', maxWidth: 680, marginBottom: 36 }}>
                Start with a free diagnostic. The form takes 60 seconds. If we’re not the right team, we’ll point you to who is.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <button onClick={openSales} style={{ padding: '16px 32px', borderRadius: 9999, background: ACCENT, border: 'none', color: CF.dark, fontFamily: 'inherit', fontSize: 14, fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 10 }}>Book your free diagnostic <ArrowRight size={16} /></button>
              </div>
            </div>
          </Reveal>
        </section>

        <SiteFooter />
      </main>

      <SolutionLeadModal open={modal.open} variant={modal.variant} solution="ai-agents" solutionName="AI Studio" accent={ACCENT} onClose={() => setModal((m) => ({ ...m, open: false }))} />
    </div>
  )
}
