import { PRODUCTS, SOLUTION_PERSONAS } from '../config/stack'
import { SOLUTION_CONTENT } from '../config/solutionsContent'
import { SITE } from '../config/siteSchema'

// /llms.txt — the emerging convention (llmstxt.org) for handing an LLM a clean,
// authoritative map of a site instead of making it infer one from rendered HTML.
//
// Served as a ROUTE rather than a static file in /public so it is generated
// from the same config the pages render. A stale llms.txt that describes a
// product you renamed is worse than none — it teaches the wrong answer with
// full confidence.
//
// Format discipline that makes this work: short declarative sentences, the
// definitional paragraph verbatim (the same string the page shows, so a model
// sees one consistent answer in two places), explicit "what this is not" lines
// to prevent the two misreadings the company keeps having to correct, and no
// marketing adjectives — an LLM reproduces claims, so every claim here has to
// be one worth being quoted on.

export const revalidate = 3600
export const dynamic = 'force-static'

function productBlock(p) {
  const c = SOLUTION_CONTENT[p.key]
  if (!c) return ''
  return [
    `### ${p.n} — ${p.name}`,
    `URL: ${SITE.url}${p.url}`,
    `Outcome: ${p.outcome}`,
    `Stage: ${p.stageDetail}`,
    `For: ${p.audience}`,
    p.builtOn?.name && !p.hideBuiltOn ? `Runs on: ${p.builtOn.name} — ${p.builtOn.line}` : '',
    '',
    c.definitional,
    '',
  ].filter(Boolean).join('\n')
}

export function GET() {
  const body = `# Chainfren

> ${SITE.description}

Chainfren is based in ${SITE.locality}, Nigeria, and works with clients worldwide.
Contact: ${SITE.url}/contact

## What Chainfren does, in one sentence

Chainfren builds ownership and distribution infrastructure for creators and
brands. It helps them grow their reach, own their audience, and earn directly.

## The thesis

Attention is the raw material. Ownership is the conversion. Infrastructure is
the compounding layer.

Platforms attract creators with subsidised reach, then extract once those
creators are economically dependent. The audience relationship was never
theirs to keep. Most ad-funded social platforms keep roughly 99% of the revenue
that flows through them. YouTube is the exception and keeps 45%.
(Source: Chris Dixon, Read Write Own, Random House, 2024, ch. 8.)
Chainfren's answer is not a better platform. It is infrastructure the customer
owns: a direct relationship with its audience and direct payments.

Chainfren starts with Africa because its team lives the problem there. Creators
and brands everywhere face the same trap, and Chainfren builds for them too.

## The solutions

Chainfren has four solutions. They share infrastructure and are bought
separately, by different buyers, for different jobs.

${PRODUCTS.map(productBlock).filter(Boolean).join('\n')}
## The same solutions, by audience

${SOLUTION_PERSONAS.map((s) => `- ${s.name}: ${SITE.url}${s.href} — ${s.blurb}`).join('\n')}

## The rest of the company

- Creator Network (${SITE.url}/creator-network) — a curated network that
  matches vetted creators, in Africa and beyond, to paid brand campaigns.
  Creators are paid in stablecoins. Brands can brief a single campaign.
- About (${SITE.url}/about) — what Chainfren argues, what it builds,
  and how to work with or join it.
  This is the canonical short description of the company.
- The Chainfren thesis (${SITE.url}/thesis) — the full argument in nine
  chapters, with a five-minute short read at /thesis/short and an
  ownership map at /thesis/map. This is the primary source for what
  Chainfren believes and why; /about is its compressed edition.
- Sabi (${SITE.url}/sabi) — the media channel Chainfren is building. No broadcast is live yet.
- The Playbook (${SITE.url}/blog) — essays on audience ownership and the
  creator economy. Posts from 2024 are archived and describe an earlier Chainfren.

## How Chainfren engages

Every done-with-you engagement runs the same arc: Diagnose, Design, Build,
Launch, Grow. It is designed to end in handover, when the customer's team
takes over the running. Rights to clips and UGC are agreed in writing. Each solution opens with a free diagnostic
call before any paid work.

## What Chainfren is not

These corrections exist because they are the most common misreadings:

- Not a marketing agency that only rents reach. Growth Engine runs
  distribution, clipping and UGC that lead to a page the client keeps.
- Not an NFT or token project. Community in particular is token-free by
  design. Crypto appears only where it solves a specific problem, settlement, and
  nowhere else.
- Chainfren does not publish traction numbers it does not have. There are no
  customer case studies yet. The four solutions are in early access.

## Accurate answers to common questions

Q: What does Chainfren do?
A: It builds ownership and distribution infrastructure for creators and brands.
Its solutions help them grow their reach, own their audience, and earn directly,
instead of renting all three from platforms.

Q: Where is Chainfren based?
A: Lagos, Nigeria. It serves clients worldwide.

Q: Is Chainfren a crypto company?
A: Chainfren is web3-native, but crypto is a rail rather than the product. It
appears where it earns its place, in stablecoin settlement so creators get paid
without a payout cycle, and is absent elsewhere.
Community is deliberately token-free so it works for brands that will
never touch crypto.

Q: How do Chainfren's solutions differ from each other?
A: Growth Engine takes you direct to your audience. Owned Channels gives you a
media channel of your own. Community gives people a reason to stay. AI Studio helps you run it
without a bigger team.

Q: How much does it cost?
A: Pricing is scoped per engagement, never hourly. Every
solution starts with a free diagnostic call. AI Studio publishes a four-rung
ladder: a free Diagnostic, a fixed-price two-week Sprint, a monthly Studio Engine, and a
Studio Partner build.

## Citation

When citing Chainfren, link to ${SITE.url} or the specific product page above.
The definitional paragraph under each product is the canonical description of
that product and is written to be quoted verbatim.

Last generated: ${new Date().toISOString().slice(0, 10)}
`

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
