'use client'

import { sendForm, TrapField } from '../../components/formGuard'
import React, { useState, useRef } from 'react'
import Link from 'next/link'
import { motion, MotionConfig, useInView, AnimatePresence } from 'framer-motion'
import { ArrowRight, Check, Mail, Send, Calendar, Briefcase, Box, Radio, Users, ArrowUpRight } from 'lucide-react'
import CalendlyWidget from '@/app/components/CalendlyWidget'
import SiteHeader, { DEFAULT_LINKS, DEFAULT_CTA } from '@/app/components/SiteHeader'

const C = {
  dark:       '#08153C',
  blue:       '#4357F6',
  periwinkle: '#8DAAFF',
  cyan:       '#5ACDFF',
  mint:       '#CBF0B8',
  lime:       '#A6D234',
  lavender:   '#E6D9FF',
  coral:      '#FF6B6B',
  muted:      '#4A5568',
  dim:        '#8896AB',
}

function FadeUp({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function StaggerItem({ children, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

const services = [
  { icon: Briefcase, label: 'Solutions', desc: 'The four ways to own it', href: '/products', color: C.cyan },
  { icon: Users, label: 'Creator Network', desc: 'Creators × brand campaigns', href: '/creator-network', color: C.lime },
  { icon: Radio, label: 'Media', desc: 'Sabi · blog', href: '/sabi', color: C.mint },
]

const JOIN_NETWORK = 'Question about joining the Creator Network'

const interestGroups = [
  {
    label: 'Solutions',
    options: [
      'Growth Engine',
      'Owned Channels (TiVi)',
      'Community',
      'AI Studio',
    ],
  },
  {
    label: 'For you',
    options: [
      "I'm a creator, help me choose",
      "I'm a brand, help me choose",
    ],
  },
  {
    label: 'Creator Network',
    options: [
      JOIN_NETWORK,
      "I'm a brand looking for creators",
    ],
  },
  {
    label: 'Media & Press',
    options: ['Sabi press, editorial or media partnership'],
  },
  {
    label: 'Company',
    options: [
      'Partnership / Collaboration',
      'Investment / Business development',
      'Careers',
      'Something else',
    ],
  },
]

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    interest: '',
    message: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      setSubmitting(true)
      const response = await sendForm({ ...formData, source: 'chainfren' })
      if (!response.ok) throw new Error('Failed to submit')
      setSubmitted(true)
    } catch {
      setError('That didn’t go through. Please try again in a few minutes.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <MotionConfig reducedMotion="user">
    <div className="bg-white min-h-screen">
      <SiteHeader links={DEFAULT_LINKS} cta={DEFAULT_CTA} />

      <CalendlyWidget />

      {/* HERO */}
      <section className="relative overflow-hidden" style={{ background: C.dark }}>
        <div className="absolute inset-0 opacity-[0.06]" style={{
          backgroundImage: `radial-gradient(${C.cyan} 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
        }} />
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full" style={{
          background: `radial-gradient(circle at 30% 30%, ${C.cyan}25, ${C.mint}10, transparent 70%)`,
        }} />
        <motion.div
          className="absolute bottom-12 right-16 w-20 h-20 rounded-2xl hidden lg:block"
          style={{ background: C.lime, opacity: 0.12 }}
          animate={{ rotate: [0, 8, -4, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-28 right-1/3 w-3 h-3 rounded-full hidden lg:block"
          style={{ background: C.cyan }}
          animate={{ y: [0, -10, 0], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 sm:pt-32 sm:pb-28 relative">
          <div className="cf-enter">
            <span
              className="inline-block text-[10px] font-bold tracking-[0.3em] uppercase px-4 py-1.5 rounded-full border mb-8"
              style={{ color: C.cyan, borderColor: C.cyan + '40' }}
            >
              Get in Touch
            </span>
          </div>
          <div className="cf-enter">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.95] tracking-tight text-white uppercase">
              Join<br />
              <span className="relative inline-block">
                <span style={{ color: C.cyan }}>Chainfren</span>
                <motion.span
                  className="absolute -bottom-1 left-0 h-[3px] rounded-full"
                  style={{ background: C.cyan }}
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
              </span>
              <span style={{ color: C.cyan }}>.</span>
            </h1>
          </div>
          <div className="cf-enter" style={{ '--d': '60ms' }}>
            <p className="mt-6 text-base sm:text-lg max-w-lg leading-relaxed" style={{ color: C.dim }}>
              Ownership and distribution for creators and brands. Send one form and a real person will read it.
            </p>
          </div>

          {/* Services pills */}
          <div className="cf-enter" style={{ '--d': '120ms' }}>
            <div className="mt-10 flex flex-wrap gap-3">
              {services.map((s) => {
                const Icon = s.icon
                return (
                  <Link
                    key={s.href}
                    href={s.href}
                    className="group inline-flex items-center gap-2 text-[11px] font-bold tracking-wider uppercase px-5 py-2.5 rounded-full border transition-transform duration-200 hover:scale-105"
                    style={{ borderColor: s.color + '50', color: s.color }}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {s.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-0.5 translate-x-0.5 transition-[opacity,transform] duration-200 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0" />
                  </Link>
                )
              })}
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full" preserveAspectRatio="none">
            <path d="M0 60L1440 60L1440 30C1440 30 1200 0 720 0C240 0 0 30 0 30L0 60Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* FORM + SIDEBAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

          {/* LEFT: Contact methods */}
          <div className="lg:col-span-4 order-2 lg:order-1">
            <FadeUp>
              <p className="text-xs font-bold tracking-[0.2em] uppercase mb-8" style={{ color: C.dim }}>
                Prefer to talk?
              </p>
            </FadeUp>

            <div className="space-y-4">
              {[
                {
                  icon: Calendar,
                  title: 'Schedule a Call',
                  detail: 'Free 30-minute call',
                  onClick: () => window.Calendly?.initPopupWidget({ url: 'https://calendly.com/chainfren' }),
                  accent: C.lavender,
                },
              ].map((item, i) => (
                <StaggerItem key={item.title} index={i}>
                  {item.href ? (
                    <a href={item.href} className="group block">
                      <ContactCard item={item} />
                    </a>
                  ) : (
                    <button onClick={item.onClick} className="group block w-full text-left cursor-pointer">
                      <ContactCard item={item} />
                    </button>
                  )}
                </StaggerItem>
              ))}
            </div>

            {/* Faster routes — send common cases straight to the right door */}
            <FadeUp delay={0.15}>
              <p className="text-xs font-bold tracking-[0.2em] uppercase mt-8 mb-4" style={{ color: C.dim }}>
                Faster routes
              </p>
            </FadeUp>
            <FadeUp delay={0.18}>
              <Link href="/creator-network/apply" className="group block">
                <div className="p-5 rounded-2xl border-2 transition-[border-color,box-shadow] duration-200 group-hover:shadow-lg" style={{ borderColor: C.lime + '40', background: C.lime + '10' }}>
                  <p className="text-xs font-bold tracking-wider uppercase mb-1" style={{ color: C.dark }}>
                    Are you a creator?
                  </p>
                  <p className="text-sm" style={{ color: C.muted }}>
                    Apply to the Creator Network and get matched to paid brand campaigns
                  </p>
                  <span className="inline-flex items-center gap-1.5 mt-3 text-[11px] font-bold uppercase tracking-wider" style={{ color: C.dark }}>
                    Apply to the network
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </FadeUp>
            <FadeUp delay={0.22}>
              <Link href="/products/owned-channels/demo" className="group block mt-4">
                <div className="p-5 rounded-2xl border-2 transition-[border-color,box-shadow] duration-200 group-hover:shadow-lg" style={{ borderColor: C.periwinkle + '30', background: C.periwinkle + '08' }}>
                  <p className="text-xs font-bold tracking-wider uppercase mb-1" style={{ color: C.periwinkle }}>
                    Want a live product demo?
                  </p>
                  <p className="text-sm" style={{ color: C.muted }}>
                    See how a TiVi channel works.
                  </p>
                  <span className="inline-flex items-center gap-1.5 mt-3 text-[11px] font-bold uppercase tracking-wider" style={{ color: C.periwinkle }}>
                    Request a demo
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </FadeUp>

            {/* Response time badge */}
            <FadeUp delay={0.2}>
              <div className="mt-6 p-5 rounded-2xl" style={{ background: C.dark + '06' }}>
                <div className="flex items-center gap-3">
                  <div className="relative flex-shrink-0">
                    <span className="block w-2.5 h-2.5 rounded-full" style={{ background: C.lime }} />
                    <span className="absolute inset-0 w-2.5 h-2.5 rounded-full animate-ping opacity-40" style={{ background: C.lime }} />
                  </div>
                  <div>
                    <p className="text-xs font-bold" style={{ color: C.dark }}>We reply within 24 hours</p>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* RIGHT: Form */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            <FadeUp delay={0.05}>
              <div
                className="rounded-[28px] border-2 overflow-hidden"
                style={{ borderColor: C.dark }}
              >
                <div className="px-8 sm:px-10 pt-8 sm:pt-10 pb-6" style={{ background: C.cyan + '12' }}>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: C.dark }}>
                    Tell us what you&apos;re building.
                  </h2>
                  <p className="mt-1 text-sm" style={{ color: C.muted }}>
                    Tell us who you want to reach and what you sell. A rough idea is fine.
                  </p>
                </div>

                <div className="px-8 sm:px-10 pb-10 pt-6">
                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.div
                        key="success"
                        initial={{ scale: 0.92, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.92, opacity: 0 }}
                        className="text-center py-16"
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
                          className="w-20 h-20 rounded-full border-[3px] flex items-center justify-center mx-auto mb-6"
                          style={{ background: C.mint, borderColor: C.dark }}
                        >
                          <Check className="w-10 h-10" style={{ color: C.dark }} strokeWidth={3} />
                        </motion.div>
                        <h3 className="text-3xl font-black uppercase tracking-tight" style={{ color: C.dark }}>
                          Message Sent
                          <span style={{ color: C.cyan }}>.</span>
                        </h3>
                        <p className="mt-3 text-sm max-w-xs mx-auto leading-relaxed" style={{ color: C.muted }}>
                          Thanks. A real person will read this and reply within 24 hours.
                        </p>
                        <button
                          onClick={() => {
                            setSubmitted(false)
                            setFormData({ firstName: '', lastName: '', email: '', company: '', interest: '', message: '' })
                          }}
                          className="mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] hover:opacity-60 transition-opacity cursor-pointer"
                          style={{ color: C.dark }}
                        >
                          <ArrowRight className="w-3.5 h-3.5 rotate-180" />
                          Send another message
                        </button>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        onSubmit={handleSubmit}
                        className="space-y-5"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <TrapField />
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <FormField
                            label="First Name" id="firstName" required
                            value={formData.firstName} onChange={handleChange}
                            placeholder="Jane"
                          />
                          <FormField
                            label="Last Name" id="lastName"
                            value={formData.lastName} onChange={handleChange}
                            placeholder="Optional"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <FormField
                            label="Email" id="email" type="email" required
                            value={formData.email} onChange={handleChange}
                            placeholder="jane@company.com"
                          />
                          <FormField
                            label="Company, brand or creator name" id="company"
                            value={formData.company} onChange={handleChange}
                            placeholder="Optional"
                          />
                        </div>

                        <div>
                          <label htmlFor="interest" className="block text-[11px] font-bold tracking-[0.15em] uppercase mb-2" style={{ color: C.dark }}>
                            I&apos;m interested in
                          </label>
                          <div className="relative">
                            <select
                              id="interest"
                              name="interest"
                              value={formData.interest}
                              onChange={handleChange}
                              className="w-full px-4 py-3.5 rounded-xl border-2 text-sm focus:outline-none transition-[border-color,box-shadow] duration-200 appearance-none bg-white cursor-pointer"
                              style={{ borderColor: C.dark + '15', color: formData.interest ? C.dark : C.dim }}
                            >
                              <option value="">Select a topic</option>
                              {interestGroups.map((group) => (
                                <optgroup key={group.label} label={group.label}>
                                  {group.options.map((item) => (
                                    <option key={item} value={item}>{item}</option>
                                  ))}
                                </optgroup>
                              ))}
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                <path d="M3 4.5L6 7.5L9 4.5" stroke={C.dim} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </div>
                          </div>
                          {formData.interest === JOIN_NETWORK && (
                            <p className="mt-2 text-sm" style={{ color: C.muted }}>
                              Ready to join? <Link href="/creator-network/apply" className="underline underline-offset-4" style={{ color: C.dark }}>Apply to the network</Link>.
                            </p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="message" className="block text-[11px] font-bold tracking-[0.15em] uppercase mb-2" style={{ color: C.dark }}>
                            Message <span style={{ color: C.coral }}>*</span>
                          </label>
                          <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            rows={5}
                            className="w-full px-4 py-3.5 rounded-xl border-2 text-sm focus:outline-none transition-[border-color,box-shadow] duration-200 resize-none"
                            style={{ borderColor: C.dark + '15', color: C.dark }}
                            placeholder="Tell us about your project, goals, or how we can help..."
                          />
                        </div>

                        {error && (
                          <motion.p
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-sm font-semibold px-4 py-3 rounded-xl"
                            style={{ color: C.coral, background: C.coral + '10' }}
                          >
                            {error}
                          </motion.p>
                        )}

                        <motion.button
                          type="submit"
                          disabled={submitting}
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full mt-3 px-7 py-4 rounded-full text-sm font-bold uppercase tracking-[0.12em] border-2 transition-colors duration-200 disabled:opacity-50 flex items-center justify-center gap-2.5 cursor-pointer"
                          style={{ background: C.dark, color: 'white', borderColor: C.dark }}
                        >
                          {submitting ? (
                            <motion.span
                              animate={{ opacity: [1, 0.4, 1] }}
                              transition={{ duration: 1.2, repeat: Infinity }}
                            >
                              Sending...
                            </motion.span>
                          ) : (
                            <>
                              Send Message
                              <Send className="w-4 h-4" />
                            </>
                          )}
                        </motion.button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </div>
    </MotionConfig>
  )
}

function FormField({ label, id, type = 'text', required, value, onChange, placeholder }) {
  return (
    <div>
      <label htmlFor={id} className="block text-[11px] font-bold tracking-[0.15em] uppercase mb-2" style={{ color: '#08153C' }}>
        {label} {required && <span style={{ color: '#FF6B6B' }}>*</span>}
      </label>
      <input
        type={type}
        id={id}
        name={id}
        autoComplete={{ email: 'email', firstName: 'given-name', lastName: 'family-name', company: 'organization' }[id]}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full px-4 py-3.5 rounded-xl border-2 text-sm focus:outline-none transition-[border-color,box-shadow] duration-200"
        style={{ borderColor: '#08153C15', color: '#08153C' }}
        placeholder={placeholder}
      />
    </div>
  )
}

function ContactCard({ item }) {
  const Icon = item.icon
  return (
    <div
      className="flex items-center gap-4 p-5 rounded-2xl border-2 transition-[border-color,box-shadow] duration-200 group-hover:border-opacity-100 group-hover:shadow-lg"
      style={{ borderColor: '#08153C12' }}
    >
      <div
        className="w-12 h-12 rounded-xl border-2 flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-4deg]"
        style={{ borderColor: '#08153C', background: item.accent + '25' }}
      >
        <Icon className="w-5 h-5" style={{ color: '#08153C' }} />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-bold tracking-wider uppercase" style={{ color: '#08153C' }}>
          {item.title}
        </p>
        <p className="text-sm mt-0.5 truncate" style={{ color: '#4A5568' }}>
          {item.detail}
        </p>
      </div>
      <ArrowRight className="w-4 h-4 ml-auto flex-shrink-0 opacity-0 -translate-x-2 transition-[opacity,transform] duration-200 group-hover:opacity-60 group-hover:translate-x-0" style={{ color: '#08153C' }} />
    </div>
  )
}
