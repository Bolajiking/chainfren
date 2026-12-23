// Shared data for the AI Studio solution page. Plain module (no
// 'use client') so the server component in page.jsx can read it for JSON-LD
// while the client component renders it. Keeps schema and UI in lockstep.

// The offer ladder — prescribe-first, four rungs. A free diagnostic is the wedge
// (earns trust before it asks for money); the paid rungs run Audit → Optimize →
// Automate, and we prescribe off-the-shelf before we build bespoke. Pricing is
// intent, not actuals — subscription base plus performance upside, never hourly.
export const TIERS = [
  {
    name: 'The Diagnostic', kind: 'Free · start here', flagship: false, free: true,
    line: 'A free audit of where your time goes across content, publishing and follow-up. You leave with one fix, whether or not we work together.',
    points: [
      'A live walkthrough of how the work happens today',
      'The five-signal waste scan: tabs, copy-paste, waiting, rework, handoffs',
      'One fix you can use straight away',
    ],
    cta: 'Book your free diagnostic', variant: 'sales',
  },
  {
    name: 'The Sprint', kind: 'Fixed price · two weeks', flagship: false,
    line: 'We take one workflow, cut the waste and ship one working automation. If a tool you can buy does the job, we recommend it.',
    points: ['One workflow, chosen with you', 'A written list of the right tools', 'One automation live, with a before-and-after measurement'],
    cta: 'Start with a Sprint', variant: 'sales',
  },
  {
    name: 'Studio Engine', kind: 'Monthly', flagship: true,
    line: 'Content, distribution and automation, operated with you every month.',
    points: ['Modules 01, 02 and 03', 'A monthly subscription, with a performance fee only where we agree one', 'Your approval on what ships'],
    cta: 'Tell us what you\'re building', variant: 'sales',
  },
  {
    name: 'Studio Partner', kind: 'Premium · the build', flagship: false,
    line: 'Everything in the Studio Engine, plus a custom build. You get a brand-locked model, AI personas and a data layer that belong to you.',
    points: ['All four modules, plus strategy', 'A custom model and data layer you keep', 'Terms can be linked to performance or equity'],
    cta: 'Tell us what you\'re building', variant: 'sales',
  },
]

// FAQ moved to config/solutionsContent.js ('ai-agents'.faq) so the page and
// its FAQPage JSON-LD render from one array. TIERS stays here — it drives both
// the pricing ladder and the Offer catalogue in the route's structured data.
