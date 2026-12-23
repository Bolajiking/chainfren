// Full landing-page copy for the two persona Solutions pages — /for-creators
// and /for-brands. Rendered by components/PersonaLanding.jsx. Design tokens
// (accent, pose, url, name) come from PRODUCTS in stack.js; this file holds the
// persona-specific framing, the per-product angle + "what you get", and the FAQ.

export const PERSONA_CONTENT = {
  creators: {
    key: 'creators',
    name: 'For Creators',
    frenVariant: 'creators',
    accentKey: 'mint',
    meta: {
      title: 'For Creators: Own Your Audience, Keep Your Money',
      description:
        'Ownership and distribution for creators. Go direct to your audience with Growth Engine, launch your own channel, build your community, and raise your output with AI.',
    },
    hero: {
      eyebrow: 'For Creators',
      h1: 'Own your audience. Keep your *money*.',
      sub: 'Build the business the platforms wouldn’t let you build. Grow your reach, launch your channel and get paid directly, all in one stack.',
      primaryCta: { label: 'Tell us what you\'re building', href: '/contact' },
    },
    tension: {
      eyebrow: 'Why this matters',
      title: 'You won the attention. Now *own* it.',
      points: [
        { n: '01', lead: 'Your work already travels.', body: 'It fills the feeds and sets the culture. The paychecks haven’t followed.' },
        { n: '02', lead: 'The platform keeps the upside.', body: 'They own the audience, the data, the reach and the money. They change the rules whenever they want, and you’re building on rented land.' },
        { n: '03', lead: 'Ownership changes the math.', body: 'Own the audience, get paid direct, and every part of your business compounds under your name.' },
      ],
    },
    stackIntro: {
      eyebrow: 'Your stack',
      title: 'Four solutions. Built for creators who want to *own* it all.',
      sub: 'Start with one and add the rest as you grow.',
    },
    stack: [
      { key: 'growth-engine', angle: 'Go direct to your audience.', bullets: ['Distribution on the platforms you use now', 'Clipping and UGC for your best work', 'Your own page and direct payments'] },
      { key: 'media-launchpad', angle: 'Own the audience, keep the revenue.', bullets: ['A TiVi channel with live and on-demand video', 'Your own storefront', 'Direct payments to a wallet you control'] },
      { key: 'ai-agents', angle: 'Scale your presence, not your overhead.', bullets: ['Agents that work in your voice, inside the limits you approve', 'Content pipelines that repurpose your best work', 'Automate the repetitive ops behind the scenes'] },
      { key: 'community-loyalty', angle: 'Turn your fans into owners.', bullets: ['Your owned community layer, on top of the platforms', 'Membership and status that reward your day-ones', 'Missions that turn members into distribution'] },
    ],
    network: {
      eyebrow: 'Creator Network',
      title: 'Get paid to work with brands.',
      body: 'Join a curated network that matches creators to campaigns, and get paid in stablecoins.',
      cta: { label: 'Join the network', href: '/creator-network' },
    },
    media: {
      eyebrow: 'Your stage',
      title: 'Sabi is in the works.',
      body: 'It’s our home for broadcasts from the African creator economy.',
      cta: { label: 'Visit Sabi', href: '/sabi' },
    },
    faq: [
      { q: 'Do I have to leave the platforms I’m already on?', a: 'No. They become the top of your funnel. The stack brings that audience to channels you own, so one platform decision doesn’t end your business.' },
      { q: 'How do I actually get paid?', a: 'Fans pay you directly in digital dollars (USDC), to a wallet you control.' },
      { q: 'Do I need to understand crypto?', a: 'No. We do, and we translate where it matters. Crypto only shows up where it solves a real problem, such as payments that reach you directly.' },
      { q: 'Can I start with just one solution?', a: 'Yes. Most creators can start with a free growth call, then add the rest as they grow.' },
    ],
    closing: {
      title: 'Ready to build something you *own*?',
      cta: { label: 'Tell us what you\'re building', href: '/contact' },
    },
  },

  brands: {
    key: 'brands',
    name: 'For Brands',
    frenVariant: 'brands',
    accentKey: 'cyan',
    meta: {
      title: 'For Brands: Go Direct to Your Customers',
      description:
        'Ownership and distribution for brands. Reach your customers directly with Growth Engine, run your own channel, build a community, and raise your output with AI.',
    },
    hero: {
      eyebrow: 'For Brands',
      h1: 'Build culture people *own*. Go direct to the people who buy from you.',
      sub: 'Everything Chainfren builds for brands, in one stack. Growth you can measure, AI that scales, media you control, and community that compounds.',
      primaryCta: { label: 'Tell us what you\'re building', href: '/contact' },
    },
    tension: {
      eyebrow: 'Why this matters',
      title: 'Reach is only worth *paying for once*.',
      points: [
        { n: '01', lead: 'Bought reach stops.', body: 'You can buy reach anywhere. When the budget stops, so does the reach.' },
        { n: '02', lead: 'Rented audiences leak.', body: 'Followers you don’t own, loyalty that resets to zero, culture you rent one campaign at a time.' },
        { n: '03', lead: 'Owned communities compound.', body: 'Turn customers into stakeholders and every campaign builds an asset you keep.' },
      ],
    },
    stackIntro: {
      eyebrow: 'Your stack',
      title: 'Four solutions for brands that want to *keep* their customers.',
      sub: 'Start with the one that fits your goal and add the rest as you grow.',
    },
    stack: [
      { key: 'growth-engine', angle: 'Go direct to your customers.', bullets: ['Distribution, clipping and UGC in one plan', 'A direct line to your customers', 'Results reported against an agreed baseline'] },
      { key: 'ai-agents', angle: 'Scale your presence, not your overhead.', bullets: ['Agents that publish and reply inside the limits you approve', 'Content pipelines without more headcount', 'Repetitive work automated, with your sign-off'] },
      { key: 'media-launchpad', angle: 'Owned channels, broadcast on your terms.', bullets: ['Your own branded streaming channel', 'Live, on-demand and pay-per-view video', 'Direct sales from your own store'] },
      { key: 'community-loyalty', angle: 'Turn customers into stakeholders.', bullets: ['Your own community layer, on top of the platforms', 'Loyalty that compounds instead of leaking', 'A pilot that compares the cost of a member signup with a paid one'] },
    ],
    network: {
      eyebrow: 'Creator Network',
      title: 'Reach the creators who move culture.',
      body: 'Creators with deep roots in Africa and reach beyond it, curated and vetted. Brief once; we match, manage, and measure.',
      cta: { label: 'Hire the network', href: '/creator-network' },
    },
    // No Sabi band for brands until Sabi launches (Dec 2026 copy review).
    media: null,
    faq: [
      { q: 'Is this an NFT play?', a: 'No. Web3 shows up only where it serves your customer, such as direct payments.' },
      { q: 'How is this different from an agency?', a: 'We take on a growth goal and report against it. Every plan includes a channel or list you own, so the audience can stay with you when the work ends.' },
      { q: 'Which solution do we start with?', a: 'Usually Growth Engine or a free AI Studio diagnostic. We scope the right entry point on a free 30-minute call.' },
      { q: 'What do we keep when the work ends?', a: 'Your page, your channel and your store. We agree the rights to clips and UGC in writing before work starts, and we hand over the running when your team is ready.' },
    ],
    closing: {
      title: 'Ready to build culture people *own*?',
      cta: { label: 'Tell us what you\'re building', href: '/contact' },
    },
  },
}
