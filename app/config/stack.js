// ─────────────────────────────────────────────────────────────────────────
// The living Chainfren stack — single source of truth.
//
// Nav mega-menus, the mobile overlay, the footer, the homepage slider, and
// the solution landing pages all read from this file. Adding a solution, a
// vertical, or flipping a stage badge is a one-line edit here; every surface
// updates. (Owned Channels Buildout §5.2 — the living-nav pattern.)
// ─────────────────────────────────────────────────────────────────────────

export const CF = {
  dark: '#08153C',
  primary: '#09011B',
  white: '#FFFFFF',
  accent: '#40ACFF',
  electric: '#40ACFF',
  periwinkle: '#8DAAFF',
  cyan: '#5ACDFF',
  mint: '#CBF0B8',
  lime: '#C8EB6D',
  lavender: '#A6E1FA',
  indigo: '#4D7AFF',
  coral: '#FF6B6B',
  muted: '#4A5568',
  dim: '#8896AB',
  subtle: '#6B6776',
  lightBlue: '#E6F4FF',
  ctaGrad: 'linear-gradient(to right, #40CBFF, #40FFCC)',
}

// Stage badges — render from `stage`; as a solution matures the label
// changes here and every nav/menu surface reflects it automatically.
export const STAGE = {
  'early-access': { label: 'Early access', tone: 'accent' },
  'live-core': { label: 'Live core', tone: 'live' },
  live: { label: 'Live', tone: 'live' },
}

// The four productized offers. Formerly framed as "Solutions"; now Chainfren's
// Products (the building blocks), matching the Stripe model where Solutions are
// these products packaged per audience. `key` values are unchanged so
// SOLUTION_CONTENT, SolutionFrenAnimated, and page `solutionKey` props still map;
// only the public `url` slugs moved under /products.
export const PRODUCTS = [
  {
    key: 'growth-engine',
    n: '01',
    name: 'Growth Engine',
    nickname: null,
    outcome: 'Go direct to your audience.',
    emphasis: 'audience',
    url: '/products/growth-engine',
    accent: CF.periwinkle,
    accentB: CF.cyan,
    pose: 'stride',
    stage: 'early-access',
    stageDetail: 'Early access',
    flagship: false,
    audience: 'Creators · public figures · artists and labels · brands',
    builtOn: { name: 'TiVi', line: 'Distribution, clipping, UGC, audience capture and direct sales.', href: '/products/growth-engine' },
    hideBuiltOn: true,
    primaryCta: 'sales',
  },
  {
    key: 'media-launchpad',
    n: '02',
    name: 'Owned Channels',
    nickname: 'TiVi',
    outcome: 'Launch the media presence you own.',
    emphasis: 'own',
    url: '/products/owned-channels',
    accent: CF.cyan,
    accentB: CF.periwinkle,
    pose: 'reach',
    stage: 'early-access',
    stageDetail: 'Now in Early Access',
    flagship: true,
    audience: 'Creators · public figures · communities · institutions',
    builtOn: { name: 'TiVi', line: 'Your Netflix. Your Twitch. Your YouTube — owned.', href: '/products/owned-channels' },
    primaryCta: 'demo',
    children: [
      { name: 'Sports & Leagues', slug: 'sports', url: '/products/owned-channels/sports' },
      { name: 'Churches & Ministries', slug: 'churches', url: '/products/owned-channels/churches' },
      { name: 'Events & Concerts', slug: 'events', url: '/products/owned-channels/events' },
      { name: 'Film & Cinema', slug: 'film', url: '/products/owned-channels/film' },
      { name: 'Music & Artists', slug: 'music', url: '/products/owned-channels/music' },
      { name: 'Content Creators', slug: 'creators', url: '/products/owned-channels/creators' },
    ],
  },
  {
    key: 'community-loyalty',
    n: '03',
    name: 'Community',
    nickname: null,
    outcome: 'Turn your audience into owners.',
    emphasis: 'owners',
    url: '/products/community',
    accent: CF.mint,
    accentB: CF.lime,
    pose: 'squad',
    // Stage corrected 30 Jul 2026 (operator call). It carried "Live core / Live"
    // against no evidenced implementation and a frozen build — the framework's
    // own repo review names "Community operating actuals" as a standing
    // evidence gap. Early access is the honest label while the offer is a
    // pilot-first, done-with-you engagement.
    stage: 'early-access',
    stageDetail: 'Early access, open to a first pilot',
    flagship: false,
    audience: 'Communities · institutions · fan bases · cultural & consumer brands',
    // Comeownity sub-brand retired (decision 13 Jul); the "Built on Comeownity"
    // band stays hidden — the page now answers "what does it run on?" with the
    // delivery menu (content.where) instead of a borrowed dependency.
    builtOn: { name: 'Chainfren community infrastructure', line: 'Membership, loyalty, and fan economics — your owned community layer.', href: '/products/community' },
    hideBuiltOn: true,
    primaryCta: 'sales',
  },
  {
    key: 'ai-agents',
    n: '04',
    name: 'AI Studio',
    nickname: null,
    outcome: 'Scale your presence, not your overhead.',
    emphasis: 'overhead',
    url: '/products/ai-studio',
    accent: CF.lavender,
    accentB: CF.electric,
    pose: 'echo',
    stage: 'early-access',
    stageDetail: 'Early access',
    flagship: false,
    audience: 'Creators · brands · communities scaling output without scaling headcount',
    builtOn: { name: "Chainfren's proven agent work", line: 'The AI layer that powers every other product.', href: '/products/ai-studio' },
    // The "Built on Chainfren infrastructure" band is self-referential for this
    // solution (it built on itself) — hidden on the page while builtOn data
    // stays intact for the hero's secondary-CTA logic.
    hideBuiltOn: true,
    primaryCta: 'sales',
  },
]

// Legacy alias — many surfaces still import { SOLUTIONS }. Keeps them working
// through the Products rename with zero behavioural change.
export const SOLUTIONS = PRODUCTS

// The self-serve door of Owned Channels. It has its own page but is not a fifth
// solution, so it stays out of PRODUCTS and every menu.
export const TVIN_DOOR = {
    key: 'creator-growth-os',
    n: '02',
    name: 'Owned Channels · self-serve',
    nickname: null,
    outcome: 'Turn influence into a business you keep.',
    emphasis: 'keep',
    url: '/products/growth-engine',
    accent: CF.periwinkle,
    accentB: CF.cyan,
    pose: 'stride',
    stage: 'live-core',
    stageDetail: 'Early access',
    flagship: false,
    audience: 'Creators · public figures · creator-founders · creator-led brands',
    builtOn: { name: 'TiVi', line: 'Your link-in-bio, but you actually own it. The self-serve door.', href: '/products/growth-engine' },
    primaryCta: 'sales',
  }

export const productByKey = (key) => PRODUCTS.find((p) => p.key === key) || (key === TVIN_DOOR.key ? TVIN_DOOR : undefined)
// Backwards-compatible name kept for the Product page components and friends.
export const solutionByKey = productByKey

// ─────────────────────────────────────────────────────────────────────────
// Solutions = the products packaged per audience (the Stripe "Solutions"
// model). Two personas, each a standalone landing page whose "stack" is a
// curated ordering of the four Products above. Nav, the /solutions chooser,
// and the persona pages all read this.
// ─────────────────────────────────────────────────────────────────────────
export const SOLUTION_PERSONAS = [
  {
    key: 'creators',
    name: 'For Creators',
    href: '/for-creators',
    frenVariant: 'creators',
    accent: CF.mint,
    tag: 'Solution',
    blurb: 'Own your audience, keep your money, and build the business the platforms wouldn’t let you build.',
    // Ordered by what a creator reaches for first.
    productKeys: ['growth-engine', 'media-launchpad', 'ai-agents', 'community-loyalty'],
  },
  {
    key: 'brands',
    name: 'For Brands',
    href: '/for-brands',
    frenVariant: 'brands',
    accent: CF.cyan,
    tag: 'Solution',
    blurb: 'Build culture people own. Go direct to the people who buy from you.',
    productKeys: ['growth-engine', 'ai-agents', 'media-launchpad', 'community-loyalty'],
  },
]

export const personaByKey = (key) => SOLUTION_PERSONAS.find((p) => p.key === key)
// Resolve a persona's productKeys into full Product objects (nav + pages).
export const personaStack = (persona) =>
  (persona?.productKeys || []).map(productByKey).filter(Boolean)

// Featured cards per menu (Solutions Pages Spec §5.1).
export const FEATURED = {
  growthEngine: {
    tag: 'Featured',
    name: 'Growth Engine',
    line: 'Distribute, amplify, and sell directly to your audience, starting on the platforms you use now.',
    cta: 'Explore Growth Engine',
    href: '/products/growth-engine',
    img: '/3d.png',
  },
  creatorNetwork: {
    tag: 'Featured',
    name: 'Creator Network',
    line: "Creators matched to brands that fit them, with deep roots in Africa and reach beyond it. Curated, vetted, paid onchain.",
    cta: 'Explore the network',
    href: '/creator-network',
    img: '/3d.png',
  },
  // Star Factor's coming-soon notice — relocated from the old Products menu into
  // Solutions. Opens the shared NotifyModal (no dedicated page yet).
  starFactor: {
    tag: 'In development',
    name: 'Star Factor',
    line: "A reality entertainment platform from Lagos, now in development.",
    cta: 'Get notified',
    action: 'notify',
    notifySource: 'nav-star-factor',
    img: '/3d6.png',
  },
}

// The thesis publication is live at its own URLs but is not announced on the
// site yet. The footer entry stays wired here so publishing it later is a
// one-line flag flip, not a rebuild of the Company column.
export const THESIS_FOOTER_LINK = ['The Chainfren thesis', '/thesis']
export const THESIS_IN_PUBLIC_NAV = false

// Footer "Explore" map — generated from the same config so nav, footer and
// sitemap can never drift apart.
export const FOOTER_COLUMNS = [
  {
    heading: 'Solutions',
    links: [
      ...PRODUCTS.map((p) => [p.name, p.url]),
      ['Creator Network', '/creator-network'],
    ],
  },
  {
    heading: 'Media',
    links: [
      ['Blog', '/blog'],
      ['Sabi', '/sabi'],
    ],
  },
  {
    heading: 'For you',
    links: SOLUTION_PERSONAS.map((p) => [p.name, p.href]),
  },
  {
    heading: 'Company',
    links: [
      // About first: it is the canonical company page and always live. The
      // thesis link stays behind its flag and sits under About once shipped,
      // since /about is the compressed edition of that same argument.
      ['About', '/about'],
      ...(THESIS_IN_PUBLIC_NAV ? [THESIS_FOOTER_LINK] : []),
      ['Contact', '/contact'],
      ['Join Chainfren', '/contact'],
    ],
  },
]
