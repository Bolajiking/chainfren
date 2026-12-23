'use client'
import React, { useRef, useState } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import {
  Send, Scissors, Video, Megaphone, UserPlus, Wallet, Check, X,
  Mic, GraduationCap, Music, Building2, ArrowRight, Zap,
} from 'lucide-react'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import SolutionLeadModal from './SolutionLeadModal'
import SolutionFrenAnimated from './SolutionFrenAnimated'
import { CF, solutionByKey } from '../config/stack'
import { SOLUTION_CONTENT } from '../config/solutionsContent'

// Solution 01: Creator Growth OS plus amplification. The page sells direct
// distribution: start on the platforms people already use, amplify with
// clipping and UGC, and bring the audience to a page and list the client keeps.
// Section order follows the other solution pages: hero, who it is for, stats,
// problem, solution, compare, how it works, segments, candor, FAQ, get started.
// Research: reports/Growth Engine research.md in the vault.
const SOL = solutionByKey('growth-engine')
const ACCENT = SOL.accent // periwinkle
const CONTENT = SOLUTION_CONTENT['growth-engine']
const SERIF = 'Georgia, "Times New Roman", serif'
const EASE = [0.22, 1, 0.36, 1]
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

const STATS = [['100%', 'Revenue to you'], ['0%', 'Platform cut'], ['1', 'Page everything leads to'], ['30min', 'Free growth call']]

const PROBLEMS = [
  { stat: '0', title: 'Followers you can contact directly', detail: 'You cannot export a single email from Instagram or TikTok. Lose the account and you lose the audience you spent years building.', bg: '#E6D9FF' },
  { stat: '~99%', title: 'Kept by most ad-funded social platforms', detail: 'YouTube is the exception, and it still keeps 45%. Everywhere else, you are paid mostly in reach.', bg: '#FFDFDF' },
  { stat: '55%', title: 'Of US creator ad spend buys amplification', detail: 'That is the 2026 projection. Paid reach stops when the budget does, and brands buy the same attention again.', bg: '#FFE8CF' },
]

const MOVES = [
  { n: '01', t: 'Distribute', d: 'Publish on the platforms you use now, with a plan for what to post and where it leads.' },
  { n: '02', t: 'Amplify', d: 'Clipping, UGC, creators and paid boosts put your best work in front of more people.' },
  { n: '03', t: 'Capture', d: 'Posts lead to your own page, where people choose to join your list.' },
  { n: '04', t: 'Sell', d: 'Sell to them directly and get paid directly. What you learn shapes the next round.' },
]

const FEATURES = [
  { icon: Send, title: 'Direct distribution', desc: 'A publishing plan for the platforms you already use. Your ideas become posts in formats that suit each one, and every post leads back to you.', bg: CF.periwinkle },
  { icon: Scissors, title: 'Clipping', desc: 'Your long videos and streams become short clips that creators post on their own accounts. Frenship, our creator network, is onboarding creators now.', bg: CF.cyan },
  { icon: Video, title: 'UGC', desc: 'Creators make videos for your channels and ads. We agree where you can use them, and for how long.', bg: CF.mint },
  { icon: Megaphone, title: 'Amplification', desc: 'We put more behind the posts that already work, through creator partnerships, communities and paid boosts.', bg: CF.lime },
  { icon: UserPlus, title: 'A page and list you keep', desc: 'Your link-in-bio becomes a page you own. People can follow and join you there, and we give them a reason to, such as early access or a drop.', bg: CF.white },
  { icon: Wallet, title: 'Direct sales', desc: 'Sell subscriptions, live event access, merch and downloads at your own prices. Payments go to a wallet you control, and you see which posts led to sales.', bg: '#A6E1FA' },
]

// By category, like AI Studio: providers inside each category vary.
const COMPARE_COLS = ['Growth Engine', 'Link-in-bio', 'Fan list tool', 'Clip agency']
const COMPARE = [
  { f: 'Clipping and UGC', v: [true, false, false, true] },
  { f: 'Brings new people to you', v: [true, false, false, true] },
  { f: 'A page of your own', v: [true, true, true, false] },
  { f: 'A contact list you keep', v: [true, true, true, false] },
  { f: 'Live and on-demand video built in', v: [true, false, false, false] },
  { f: 'Tracks a view through to a sale', v: [true, false, false, false] },
  { f: 'Planned and run with you', v: [true, false, false, true] },
]

const SEGMENTS = [
  { icon: Mic, title: 'Creators & public figures', line: 'You already won the attention. Turn it into a business with your name on the deed.', bg: CF.periwinkle },
  { icon: Music, title: 'Musicians & artists', line: 'Releases, tickets and merch, sold straight to the people who came for the music.', bg: CF.cyan },
  { icon: Building2, title: 'Brands', line: 'Reach customers through content they choose to watch, then keep a direct line to them.', bg: CF.mint },
  { icon: GraduationCap, title: 'Coaches & educators', line: 'Cohorts, courses and community, sold direct and priced by you.', bg: CF.lime },
]

const H2 = { fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.05, color: CF.dark, marginTop: 12 }
const em = (t, color) => <span style={{ fontStyle: 'italic', color }}>{t}</span>
const pill = (bg, color, border = bg) => ({ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '15px 28px', borderRadius: 9999, background: bg, color, border: `2px solid ${border}`, cursor: 'pointer', textDecoration: 'none', fontFamily: 'inherit', fontSize: 13.5, fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase' })
const iconBox = { width: 48, height: 48, borderRadius: 14, background: '#fff', border: `2px solid ${CF.dark}`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }

function CardGrid({ items, min, text, h = 18 }) {
  return (
    <div style={{ display: 'grid', gap: 8, gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${min}px), 1fr))` }}>
      {items.map((f, i) => {
        const Icon = f.icon
        return (
          <Reveal key={f.title} delay={(i % 4) * 0.06}>
            <div className="cg-card-hover" style={{ ...cardBase, background: f.bg, padding: '28px 26px', height: '100%' }}>
              {f.stat
                ? <div style={{ fontFamily: SERIF, fontSize: 'clamp(2.8rem, 5vw, 4rem)', lineHeight: 1, marginBottom: 18 }}>{f.stat}</div>
                : <span style={{ width: 46, height: 46, borderRadius: 14, background: CF.white, border: `2px solid ${CF.dark}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 22 }}><Icon size={20} color={CF.dark} /></span>}
              <h3 style={{ fontSize: h, fontWeight: 500, marginBottom: 8, letterSpacing: '-0.01em' }}>{f.title}</h3>
              <p style={{ fontSize: 14.5, lineHeight: 1.6, color: 'rgba(8,21,60,0.78)' }}>{f[text]}</p>
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}

function Hero({ onSales, onAccess }) {
  return (
    <section style={{ maxWidth: 1480, margin: '0 auto', padding: '20px 16px 0' }}>
      <div className="cg-hero" style={{ ...cardBase, background: CF.dark, color: '#fff', padding: 'clamp(32px, 5vw, 64px)', display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 32, alignItems: 'center', backgroundImage: `radial-gradient(ellipse at 85% 12%, ${ACCENT}44, transparent 55%), radial-gradient(ellipse at 8% 100%, ${CF.cyan}2E, transparent 55%)` }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 22 }}>
            <Eyebrow color={ACCENT}>Growth Engine</Eyebrow>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '5px 12px', borderRadius: 9999, border: `1.5px solid ${ACCENT}`, color: ACCENT, fontSize: 10.5, fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase' }}><Zap size={12} /> Early access</span>
          </div>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}
            style={{ fontSize: 'clamp(2.6rem, 6vw, 5rem)', fontWeight: 500, lineHeight: 0.98, letterSpacing: '-0.03em', margin: 0, maxWidth: 900 }}>
            Go direct to your <span style={{ fontStyle: 'italic', paddingRight: '0.06em', background: `linear-gradient(110deg, #fff 30%, ${ACCENT} 55%, #fff 80%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>audience.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
            style={{ fontSize: 'clamp(16px, 1.9vw, 20px)', lineHeight: 1.55, color: 'rgba(255,255,255,0.82)', maxWidth: 680, marginTop: 24 }}>
            Growth Engine helps you <strong style={{ color: '#fff', fontWeight: 500 }}>distribute on your own terms</strong>. Start on the platforms you already use, amplify your work with clipping and UGC, and turn attention into contacts, customers and sales.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3, ease: EASE }} style={{ display: 'flex', gap: 12, marginTop: 32, flexWrap: 'wrap' }}>
            <button onClick={onAccess} style={pill(ACCENT, CF.dark)}>Request access <ArrowRight size={16} /></button>
            <button onClick={onSales} style={pill('transparent', '#fff', 'rgba(255,255,255,0.4)')}>Tell us what you&apos;re building</button>
          </motion.div>
          <p style={{ marginTop: 28, fontSize: 14, color: 'rgba(255,255,255,0.65)' }}><strong style={{ color: '#fff', fontWeight: 500 }}>Keep the platforms you&apos;re on.</strong> They bring people in, and the relationship comes home to you.</p>
        </div>
        <motion.div className="cg-hero-art" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.2, ease: EASE }} style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
          <span style={{ position: 'absolute', width: '78%', aspectRatio: '1', borderRadius: '50%', background: `radial-gradient(circle, ${ACCENT}55, transparent 70%)`, filter: 'blur(12px)' }} />
          <SolutionFrenAnimated id="growth-engine" color={ACCENT} sub={CF.cyan} label="Growth Engine" style={{ width: 'min(360px, 60vw)', aspectRatio: '1', position: 'relative' }} />
        </motion.div>
      </div>
    </section>
  )
}

const WRAP = { maxWidth: 1480, margin: '0 auto', padding: '64px 16px 0' }
const LEAD = { fontSize: 16.5, color: CF.muted, lineHeight: 1.6, marginTop: 16 }
const CENTER = { maxWidth: 780, margin: '0 auto 40px', textAlign: 'center' }

export default function GrowthEngine() {
  const [modal, setModal] = useState({ open: false, variant: 'sales' })
  const [faqOpen, setFaqOpen] = useState(0)
  const openSales = () => setModal({ open: true, variant: 'sales' })
  const openAccess = () => setModal({ open: true, variant: 'access' })

  return (
    <div style={{ background: '#F5F4EE', color: CF.dark, minHeight: '100vh', fontFamily: 'var(--font-inter), "Inter Display", "Inter", Inter Fallback, sans-serif' }}>
      <style dangerouslySetInnerHTML={{ __html: `
        .cg-card-hover { transition: transform 300ms cubic-bezier(0.22,1,0.36,1); }
        @media (hover: hover) and (pointer: fine) { .cg-card-hover:hover { transform: translateY(-4px); } }
        @media (max-width: 860px){ .cg-hero { grid-template-columns: 1fr !important; } .cg-hero-art { order: -1; } }
        @media (max-width: 760px){ .cg-faq { grid-template-columns: 1fr !important; } }
        .cg-compare-scroll::-webkit-scrollbar { height: 6px; }
        @media (max-width: 560px){ .cg-stats { grid-template-columns: repeat(2, 1fr) !important; } .cg-stats > div:nth-child(3) { border-left: none !important; } }
      ` }} />
      <SiteHeader accent={ACCENT} badgeLabel="Products" cta={{ label: 'Tell us what you\'re building', onClick: openSales }} />

      <main style={{ paddingBottom: 8 }}>
        <Hero onSales={openSales} onAccess={openAccess} />

        {/* Definitional (GEO) */}
        <section style={{ maxWidth: 1480, margin: '0 auto', padding: '8px 16px 0' }}>
          <Reveal><div style={{ ...cardBase, background: CF.white, padding: 'clamp(24px, 3vw, 36px)', marginTop: 8 }}>
            <p style={{ fontSize: 'clamp(1.7rem, 3.6vw, 2.75rem)', fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.15, color: CF.dark }}>
              For creators, artists, public figures, and brands.
            </p>
            <p style={{ fontSize: 'clamp(13px, 1.4vw, 15px)', fontWeight: 500, letterSpacing: '0.02em', color: CF.muted, marginTop: 14 }}>
              Distribute, amplify, and sell <span style={{ fontStyle: 'italic', color: CF.indigo }}>directly to your audience</span>, starting on the platforms you use now.
            </p>
          </div></Reveal>
        </section>

        {/* Stats */}
        <section style={{ maxWidth: 1480, margin: '0 auto', padding: '8px 16px 0' }}>
          <Reveal><div style={{ ...cardBase, background: CF.dark, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }} className="cg-stats">
            {STATS.map(([v, l], i) => (
              <div key={l} style={{ padding: 'clamp(22px, 3vw, 34px) 16px', textAlign: 'center', borderLeft: i ? '1px solid rgba(255,255,255,0.12)' : 'none' }}>
                <div style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 500, color: '#fff' }}>{v}</div>
                <div style={{ fontSize: 11.5, letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 500, color: ACCENT, marginTop: 4 }}>{l}</div>
              </div>
            ))}
          </div></Reveal>
        </section>

        {/* Problem */}
        <section style={WRAP}>
          <Reveal><div style={CENTER}>
            <Eyebrow color={CF.coral}>The problem</Eyebrow>
            <h2 style={H2}>Attention on rented land pays the landlord {em('first', CF.indigo)}.</h2>
            <p style={LEAD}>You did the hard part. But the platform holds the audience, sets the rates, and changes the rules without asking. The money moves accordingly.</p>
          </div></Reveal>
          <CardGrid items={PROBLEMS} min={280} text="detail" />
          <p style={{ textAlign: 'center', marginTop: 18, fontSize: 12.5, color: CF.muted, lineHeight: 1.6 }}>
            Platform take-rate figures from Chris Dixon, <em>Read Write Own</em> (Random House, 2024), ch. 8. Creator ad spend from the IAB, reported by <a href="https://digiday.com/marketing/in-graphic-detail-heres-what-the-creator-economy-is-expected-to-look-like-in-2026/" target="_blank" rel="noopener noreferrer" style={{ color: CF.dark, textDecoration: 'underline', textUnderlineOffset: 3 }}>Digiday</a>.
          </p>
          <Reveal delay={0.2}><p style={{ textAlign: 'center', fontSize: 20, fontWeight: 500, color: CF.dark, marginTop: 32 }}>Two hundred people paying you $5 a month is $1,000 a month. <span style={{ color: CF.indigo }}>And it doesn’t care what your CPM is.</span></p></Reveal>
        </section>

        {/* Features */}
        <section id="features" style={{ ...WRAP, scrollMarginTop: 140 }}>
          <Reveal><div style={CENTER}>
            <Eyebrow color={CF.indigo}>The solution</Eyebrow>
            <h2 style={H2}>Everything you need to grow {em('directly', CF.indigo)}.</h2>
            <p style={LEAD}>Distribution, clipping, UGC, audience capture and direct sales, working from one plan.</p>
          </div></Reveal>
          <CardGrid items={FEATURES} min={380} text="desc" />
        </section>

        {/* Compare */}
        <section id="compare" style={{ maxWidth: 1080, margin: '0 auto', padding: '64px 16px 0', scrollMarginTop: 140 }}>
          <Reveal><div style={{ textAlign: 'center', marginBottom: 32 }}>
            <Eyebrow color={CF.indigo}>Compare</Eyebrow>
            <h2 style={{ ...H2, fontSize: 'clamp(1.9rem, 4vw, 3rem)' }}>Reach and relationship, in {em('one', CF.indigo)} plan.</h2>
          </div></Reveal>
          <Reveal delay={0.1}>
            <p className="cf-compare-hint">Swipe to compare <span aria-hidden="true">→</span></p>
            <div className="cf-compare cg-compare-scroll" tabIndex={0} role="region" aria-label="Comparison table" style={{ ...cardBase, background: CF.white, overflowX: 'auto' }}>
              <div style={{ minWidth: 660 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr repeat(4, minmax(86px, 112px))', background: ACCENT, borderBottom: `2px solid ${CF.dark}` }}>
                  {['Feature', ...COMPARE_COLS].map((p, i) => (
                    <div key={p} style={{ padding: i ? '14px 8px' : '14px 18px', textAlign: i ? 'center' : 'left', fontSize: 11, fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: CF.dark, borderLeft: i ? `1px solid ${CF.dark}22` : 'none' }}>{p}</div>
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
          <Reveal delay={0.12}><p style={{ textAlign: 'center', margin: '14px auto 0', fontSize: 12, color: CF.muted, maxWidth: 760, lineHeight: 1.5 }}>
            Compared by category, on what each type of service typically offers. Individual providers differ, so check current terms. Where a category matches, we mark it.
          </p></Reveal>
          <Reveal delay={0.15}><div style={{ textAlign: 'center', marginTop: 28 }}>
            <button onClick={openAccess} style={pill(CF.dark, '#fff')}>Request access <ArrowRight size={15} /></button>
          </div></Reveal>
        </section>

        {/* How it works */}
        <section id="how" style={{ ...WRAP, scrollMarginTop: 140 }}>
          <Reveal><div style={{ maxWidth: 1000, marginBottom: 32 }}><Eyebrow color={CF.indigo}>How it works</Eyebrow><h2 style={H2}>Start where your audience {em('already', CF.indigo)} is.</h2><p style={{ ...LEAD, maxWidth: 700 }}>Four moves, run as one loop. With a small audience, we put more into reach. With a larger one, we start by giving your followers a reason to join you.</p></div></Reveal>
          <div style={{ display: 'grid', gap: 8, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))' }}>
            {MOVES.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.06}><div style={{ ...cardBase, background: CF.white, padding: '28px 26px', height: '100%' }}>
                <div style={{ fontFamily: SERIF, fontSize: 40, lineHeight: 1, color: CF.dark, marginBottom: 18 }}>{s.n}</div>
                <h3 style={{ fontSize: 20, fontWeight: 500, marginBottom: 8 }}>{s.t}</h3>
                <p style={{ fontSize: 14.5, color: CF.muted, lineHeight: 1.6 }}>{s.d}</p>
              </div></Reveal>
            ))}
          </div>
        </section>

        {/* Two ways to run it */}
        <section style={WRAP}>
          <Reveal><div style={{ maxWidth: 820, marginBottom: 32 }}><Eyebrow color={CF.muted}>Two ways to run it</Eyebrow><h2 style={H2}>Run it yourself, or run it {em('with', CF.indigo)} us.</h2></div></Reveal>
          <div style={{ display: 'grid', gap: 8, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))' }}>
            <Reveal><div style={{ ...cardBase, background: CF.white, padding: 'clamp(28px, 4vw, 40px)', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <Eyebrow color={CF.indigo}>Self-serve · TiVi</Eyebrow>
              <h3 style={{ fontSize: 24, fontWeight: 500, margin: '14px 0 12px', letterSpacing: '-0.01em' }}>Your link-in-bio, but you actually own it.</h3>
              <p style={{ fontSize: 15, color: CF.muted, lineHeight: 1.6, marginBottom: 24 }}>Set up your page, switch on payments and start capturing. You run the platform and bring the traffic.</p>
              <button onClick={openAccess} style={{ ...pill('transparent', CF.dark, CF.dark), marginTop: 'auto', cursor: 'pointer' }}>Request access <ArrowRight size={14} /></button>
            </div></Reveal>
            <Reveal delay={0.1}><div style={{ ...cardBase, background: CF.dark, color: '#fff', padding: 'clamp(28px, 4vw, 40px)', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', backgroundImage: `radial-gradient(70% 60% at 90% 10%, ${ACCENT}33, transparent 60%)` }}>
              <Eyebrow color={ACCENT}>Done-with-you · Growth Engine</Eyebrow>
              <h3 style={{ fontSize: 24, fontWeight: 500, margin: '14px 0 12px', letterSpacing: '-0.01em' }}>We build and run the growth plan with you.</h3>
              <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.8)', lineHeight: 1.6, marginBottom: 20 }}>We handle distribution, clipping, UGC, capture and offers with you until your team can run them. You keep the page, the list and the plan.</p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
                {['Diagnose', 'Design', 'Build', 'Launch', 'Grow'].map((s) => <span key={s} style={{ padding: '5px 12px', borderRadius: 9999, border: '1px solid rgba(255,255,255,0.25)', fontSize: 11, fontWeight: 500, letterSpacing: '0.04em', color: 'rgba(255,255,255,0.85)' }}>{s}</span>)}
              </div>
              <button onClick={openSales} style={{ ...pill(ACCENT, CF.dark), marginTop: 'auto' }}>Tell us what you&apos;re building <ArrowRight size={14} /></button>
            </div></Reveal>
          </div>
        </section>

        {/* Who it's for */}
        <section id="who" style={{ ...WRAP, scrollMarginTop: 140 }}>
          <Reveal><div style={CENTER}><Eyebrow color={CF.indigo}>Who it’s for</Eyebrow><h2 style={H2}>Built for people with something to {em('share', CF.indigo)}.</h2><p style={LEAD}>Any audience size. What changes is where we start.</p></div></Reveal>
          <CardGrid items={SEGMENTS} min={250} text="line" h={20} />
        </section>

        {/* Candor */}
        <section style={{ maxWidth: 1080, margin: '0 auto', padding: '64px 16px 0' }}>
          <Reveal><div style={{ ...cardBase, background: ACCENT, padding: 'clamp(32px, 5vw, 56px)', textAlign: 'center' }}>
            <Eyebrow>Building in the open</Eyebrow>
            <p style={{ fontSize: 'clamp(1.2rem, 2.6vw, 1.75rem)', fontWeight: 500, letterSpacing: '-0.01em', lineHeight: 1.3, margin: '14px auto 0', maxWidth: 760 }}>
              Early access, open to first clients. When we have real numbers, we&apos;ll publish them. No invented ones.
            </p>
          </div></Reveal>
        </section>

        {/* FAQ */}
        <section id="faq" style={{ maxWidth: 1480, margin: '0 auto', padding: '64px 16px 0', scrollMarginTop: 140 }}>
          <div className="cg-faq" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,2fr)', gap: 32 }}>
            <Reveal><div style={{ padding: '8px 8px 0' }}>
              <Eyebrow color={CF.indigo}>FAQ</Eyebrow>
              <h2 style={{ fontSize: 'clamp(1.9rem, 3.5vw, 3rem)', fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.05, color: CF.dark, marginTop: 12 }}>Frequently asked questions.</h2>
            </div></Reveal>
            <Reveal delay={0.1}>
              <div style={{ ...cardBase, background: CF.white, padding: '0 clamp(18px, 4vw, 32px)' }}>
                {CONTENT.faq.map((it, i) => {
                  const isOpen = faqOpen === i
                  return (
                    <div key={i} style={{ borderBottom: i < CONTENT.faq.length - 1 ? '1.5px solid rgba(8,21,60,0.12)' : 'none' }}>
                      <button onClick={() => setFaqOpen(isOpen ? -1 : i)} style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', padding: 'clamp(18px,3vw,22px) 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, fontFamily: 'inherit' }}>
                        <span style={{ fontSize: 'clamp(0.95rem, 1.4vw, 1.1rem)', fontWeight: 500, color: CF.dark, lineHeight: 1.3, flex: 1 }}>{it.q}</span>
                        <span style={{ width: 30, height: 30, borderRadius: '50%', border: `2px solid ${CF.dark}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transform: isOpen ? 'rotate(45deg)' : 'rotate(0)', transition: 'transform 300ms cubic-bezier(0.22,1,0.36,1), background 200ms', background: isOpen ? CF.dark : CF.white, color: isOpen ? '#fff' : CF.dark }}>
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                        </span>
                      </button>
                      <div style={{ display: 'grid', gridTemplateRows: isOpen ? '1fr' : '0fr', transition: 'grid-template-rows 400ms cubic-bezier(0.22,1,0.36,1)' }}>
                        <div style={{ overflow: 'hidden' }}>
                          <p style={{ fontSize: 15, color: CF.muted, lineHeight: 1.65, paddingBottom: 'clamp(18px, 3vw, 24px)', paddingRight: 'clamp(0px, 4vw, 48px)' }}>{it.a}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Get started */}
        <section style={WRAP}>
          <Reveal><div style={{ ...cardBase, background: CF.dark, color: '#fff', padding: 'clamp(40px, 7vw, 96px) clamp(28px, 6vw, 80px)', backgroundImage: `radial-gradient(ellipse at 80% 20%, ${ACCENT}55, transparent 60%), radial-gradient(ellipse at 20% 100%, #3D1F73aa, transparent 60%)` }}>
            <Eyebrow color={ACCENT}>Get started</Eyebrow>
            <h2 style={{ fontSize: 'clamp(2.25rem, 6vw, 5rem)', fontWeight: 500, lineHeight: 0.98, letterSpacing: '-0.03em', margin: '20px 0 28px' }}>Ready to go {em('direct?', ACCENT)}</h2>
            <p style={{ fontSize: 17, lineHeight: 1.6, color: 'rgba(255,255,255,0.82)', maxWidth: 680, marginBottom: 36 }}>
              Tell us what you&apos;re building. The form takes 60 seconds. If we&apos;re not the right team, we&apos;ll point you to who is.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button onClick={openSales} style={pill(ACCENT, CF.dark)}>Tell us what you&apos;re building <ArrowRight size={16} /></button>
              <Link href="/products/owned-channels" style={pill('transparent', '#fff', '#fff')}>Explore Owned Channels</Link>
            </div>
          </div></Reveal>
        </section>

        <SiteFooter />
      </main>

      <SolutionLeadModal open={modal.open} variant={modal.variant} solution={SOL.key} solutionName={SOL.name} accent={ACCENT} onClose={() => setModal((m) => ({ ...m, open: false }))} />
    </div>
  )
}
