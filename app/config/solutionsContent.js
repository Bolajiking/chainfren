// Shared copy for the Product pages.
//
// Each of the four Products renders from its own page component
// (GrowthEngine · MediaLaunchpad · CommunityEngine · AiAgentStudio) on one
// shared framework: hero → definitional → stats → problem → features →
// compare → how you buy it → who it's for → candor → FAQ → get started.
// Visual/product data (stats, features, comparison rows, segments) lives in
// each component. THIS file holds only what has to be shared with the server:
//
//   meta         → <head> title/description on the route
//   definitional → the GEO paragraph, quoted by AI search; also Service.description in JSON-LD
//   serviceType  → Service.serviceType in JSON-LD
//   faq          → rendered by the page AND emitted as FAQPage JSON-LD (one source, never drifts)
//
// Keep the definitional paragraphs crawlable and stable — they are written to
// be extracted verbatim by answer engines.
//
// EVIDENCE RULES (framework non-negotiables, applied to public copy):
//   · No invented traction. A figure ships only with a source, rendered.
//   · Mechanisms, not outcomes, until a paying client exists.

// The shared "How we work" strip — used by the persona (For Creators /
// For Brands) landing pages.
export const HOW_WE_WORK = {
  eyebrow: 'How we work',
  title: 'From attention to ownership.',
  steps: [
    { n: '01', t: 'Diagnose', d: 'Free 30-minute call. We learn what you’re building. If we’re not the right team, we say so on the call.' },
    { n: '02', t: 'Design', d: 'A written plan: positioning, infrastructure, distribution, KPIs. You sign off before we build a thing.' },
    { n: '03', t: 'Build', d: 'Audience capture, payment rails, community layer, onchain where it earns its place. Your page, channel and store belong to you.' },
    { n: '04', t: 'Launch', d: 'We plan the launch with you and run distribution across your channels.' },
    { n: '05', t: 'Grow', d: 'Operational support until your team can run the engine without us.' },
  ],
}

export const SOLUTION_CONTENT = {
  'growth-engine': {
    breadcrumb: 'Growth Engine',
    definitional:
      'Growth Engine is a growth system that helps creators and brands distribute directly to their audience, on their own terms. It starts on the platforms you use now, amplifies your work with clipping, UGC and creator partnerships, and turns attention into contacts, customers and sales you can measure.',
    serviceType: 'Direct distribution, clipping, UGC and audience growth',
    faq: [
      { q: 'What is Growth Engine?', a: 'Growth Engine is Chainfren’s system for growing a direct audience. We help you distribute on the platforms you use now, amplify your best work, and bring people to a page and list of your own, where you can sell to them directly.' },
      { q: 'Do I have to leave the platforms I’m on?', a: 'No. They are where people discover you. Growth Engine gives those people a way to join you directly, so a platform decision does not end your business.' },
      { q: 'Are clipping and UGC included?', a: 'Yes. Clipping turns your long videos into short clips that travel. UGC gives you creator-made videos for your own channels and ads. We use each one where it serves your goal.' },
      { q: 'Who owns the clips and the pages?', a: 'We agree clip and usage rights in writing before launch. In open clipping, the pages belong to the people who post. If you want pages you keep, we plan for accounts in your name.' },
      { q: 'How is it different from Owned Channels?', a: 'Growth Engine brings people to you and starts the direct relationship. Owned Channels gives you a full media channel for live and on-demand programming. Both run on TiVi, so you can start with one and add the other.' },
      { q: 'How is it different from AI Studio?', a: 'Growth Engine is responsible for the growth goal. AI Studio builds the agents and content pipelines that raise your output. A growth plan can use AI Studio where it helps.' },
      { q: 'Do I need a big audience already?', a: 'No, but it changes where we start. With a small audience, most of the work goes into reach. With a larger one, we start by giving your followers a reason to join your list.' },
      { q: 'What do you measure?', a: 'Views, sign-ups, sales and the cost of each new contact. We record a baseline first, so you can see what moved.' },
      { q: 'What do I keep if I leave?', a: 'Your page, your content, your money and your list. Ask for a full copy of the list at any time and we send it.' },
      { q: 'How does pricing work?', a: 'Running it yourself is free to start. Done-with-you work begins with a free 30-minute call. After that comes a setup, a monthly plan and a handover to your team. The budget for clips, creators and ads is separate, and you approve it first.' },
    ],
    meta: {
      title: 'Growth Engine: Go Direct to Your Audience',
      description: 'Distribute directly to your audience on your own terms. Platform distribution, clipping, UGC, audience capture and direct sales in one stack for creators and brands.',
    },
  },

  'media-launchpad': {
    breadcrumb: 'Owned Channels',
    definitional:
      'Owned Channels is Chainfren’s productized solution for launching a branded media presence you own. It stands up live and on-demand streaming, a built-in storefront, and direct fan payments for creators, brands, churches, sports leagues, event organizers, filmmakers, and musicians. The channel, the content and the revenue belong to the client. It runs on TiVi.',
    serviceType: 'Owned media platform launch: streaming, broadcasting, distribution & direct monetization',
    faq: [
      { q: 'What’s the difference between TiVi and Owned Channels?', a: 'TiVi is the platform. You can set it up yourself. Owned Channels is the full solution, where we build and launch it with you.' },
      { q: 'How much does TiVi cost?', a: 'TiVi is free to start if you run it yourself, and it takes no cut of what you earn. If you want us to build and launch it with you, we start with a free 30-minute call and give you a written scope and price.' },
      { q: 'Do I need coding skills?', a: 'No. Launch your branded streaming channel in minutes with our no-code setup. If you can set up a social media profile, you can launch on TiVi.' },
      { q: 'Can I add my existing videos?', a: 'Yes. Upload the video files you have the rights to, and they become part of your on-demand library. On a done-with-you launch, we help you move them across.' },
      { q: 'How is TiVi different from YouTube or Twitch?', a: 'YouTube keeps 45% of your ad revenue, and Twitch keeps 50% of subscriptions. TiVi takes no cut. Your audience pays you directly, your subscriber list belongs to you, and no algorithm decides who sees your channel.' },
      { q: 'What about discoverability?', a: 'TiVi is your home base. People find you on social media, through your link, or through your Growth Engine plan. Then they join you directly.' },
      { q: 'Can I use WhatsApp or Telegram?', a: 'Yes. They are good ways to reach people, and other companies run them. We help you keep your own contact list alongside.' },
      { q: 'Can organizations and brands use TiVi?', a: 'Yes. TiVi is built for creators, brands, churches, sports leagues, music labels, event promoters and film studios. It suits any organization that wants its own streaming channel with direct sales.' },
    ],
    meta: {
      title: 'Owned Channels: Your Own Streaming Channel on TiVi',
      description: 'A streaming channel, a storefront and a subscriber list that belong to you. Self-serve or done with you.',
    },
  },

  'creator-growth-os': {
    breadcrumb: 'Self-serve',
    definitional:
      'The TiVi page is the self-serve door to Owned Channels, for creators, public figures, and creator-led brands. It puts audience capture, direct fan payments, content sales and a storefront in one place. It runs on TiVi.',
    serviceType: 'Self-serve audience, storefront and payments page for creators',
    faq: [
      { q: 'What is the self-serve page?', a: 'The self-serve door to Owned Channels. You set up your page, go live, open your store and get paid directly. It runs on TiVi.' },
      { q: 'How is this different from the full Owned Channels solution?', a: 'Here you set everything up yourself. With Owned Channels, we design, build and launch it with you. Both run on TiVi.' },
      { q: 'What does it run on?', a: 'TiVi. If you want help, Owned Channels is the done-with-you version.' },
      { q: 'How do I get paid?', a: 'Fans pay you directly in stablecoins. The money goes to a wallet you control. There is no platform cut.' },
      { q: 'What do I keep if I leave?', a: 'Your money, in a wallet you control. Your member list, your content and your storefront. Ask for a full copy at any time and we send it.' },
      { q: 'Do I have to leave the platforms I’m on?', a: 'No. They become the top of your funnel. Discovery still happens where the algorithms are; your page captures that audience into channels you own, so a platform decision can never wipe out your business.' },
      { q: 'Do I need to understand crypto?', a: 'No. Crypto shows up in one place: money that settles without a middleman. Everything else is a normal product.' },
      { q: 'How does pricing work?', a: 'Start free. Set up your hub yourself. The done-with-you engagement is scoped on a call: setup, then the monthly operating cadence, then handover to your team. We price the outcome, never the hour.' },
      { q: 'Where do we start?', a: 'A free 30-minute call — you leave with the one fix worth doing first whether or not we go further.' },
    ],
    meta: {
      title: 'Your Link-in-Bio, Owned',
      description: 'Everything behind your audience in one place. Capture it, sell to it, and get paid directly. The self-serve door to Owned Channels.',
    },
  },

  'community-loyalty': {
    breadcrumb: 'Community',
    definitional:
      'Community is Chainfren’s productized solution for building an owned community layer. That is a members’ space a creator or brand owns, on top of the platforms where discovery already happens. It covers community architecture, membership and loyalty programs, fan economics, and member-driven growth for communities, fan bases, and consumer brands. It is token-free by design, so it works for any brand, crypto-native or not. It is in early access and open to a first pilot.',
    serviceType: 'Owned community layer: architecture, membership & loyalty, fan economics',
    faq: [
      { q: 'What is Community?', a: 'Community is Chainfren’s solution for building an owned community layer. It covers membership, loyalty, rewards and missions, in a space you own or on the platforms your people already use.' },
      { q: 'Is this an NFT or token project?', a: 'No. Community is token-free by design. There is no coin and no NFT drop, and your members do not need a crypto wallet. It works for any brand, crypto-native or not.' },
      { q: 'Where does the community actually live?', a: 'Wherever your people already are. That can be a gated members’ space on your own domain, a channel you own, or a layer inside WhatsApp, Telegram or Discord. We suggest a dedicated app only when the community is large enough to justify the install.' },
      { q: 'What do “owners” actually own?', a: 'We write both sides down before launch. You own the member list, the community space, the loyalty ledger and everything we build. Your members own their identity, their contribution record, their consent and the standing they earn. Ask for a full copy of the list at any time and we send it.' },
      { q: 'Is this just a loyalty program?', a: 'A loyalty program makes people stay. Community is also designed to help them bring others, and missions are scored on results. The pilot compares what a member-driven signup costs you with what you pay today. If it doesn’t beat your paid cost, we tell you and price it as a loyalty program.' },
      { q: 'Who runs it day to day?', a: 'We can build it and hand it over, or build it and run it with you. The plan is for an agent to carry routine work such as moderation, onboarding and common questions. People make the judgment calls and give the approvals.' },
      { q: 'How do you stop the rewards being farmed?', a: 'We design the controls into the pilot. Verification tiers limit reward size. Caps apply per member, per mission and per period. Rewards settle after a holding window, and you can stop a campaign and cancel rewards that have not settled. A person approves anything that carries your name.' },
      { q: 'What about promotions law and member data?', a: 'We plan for both before launch. Rewards follow published criteria and never random draws. Members give consent before they join your list. Promotions and data-protection rules differ by country, so we agree the legal review with you as part of the pilot.' },
      { q: 'How does pricing work?', a: 'Start with a free 30-minute call. Then we scope a pilot with one cohort and one mission type, and compare the cost of a member-driven signup with a paid one. After that we run the full program with you, then hand it over to your team. We price per engagement, never hourly.' },
    ],
    meta: {
      title: 'Community: Your Owned Community Layer',
      description: 'Membership, loyalty and rewards that turn followers into members with a stake. Token-free by design.',
    },
  },

  'ai-agents': {
    breadcrumb: 'AI Studio',
    definitional:
      'AI Studio is Chainfren’s AI-native machine for creators, brands, and consumer companies. It builds the agents and content pipelines that raise your output without raising your headcount. They create, publish and follow up inside the limits you approve.',
    serviceType: 'AI agents, content pipelines, publishing and automation',
    faq: [
      { q: 'What is AI Studio?', a: 'AI Studio builds the agents and content pipelines that raise your output without raising your headcount. It has four modules: AI Content Engine, AI Distribution, Automation, and Intelligence & Measurement. You switch on the ones you need.' },
      { q: 'What are the four modules?', a: 'AI Content Engine makes on-brand content and turns one idea into many formats. AI Distribution publishes, schedules and cross-posts inside the limits you approve. Automation handles replies, follow-up and WhatsApp order flows. Intelligence & Measurement shows what was published and how it performed.' },
      { q: 'Can AI agents distribute my content automatically?', a: 'Yes. Agents publish, schedule and repurpose content inside the channels, rules and limits you approve. Anything new or sensitive goes to a person first.' },
      { q: 'How is this different from an AI video or content agency?', a: 'An agency sends you finished assets. We build the pipeline that makes them, publishes them and reports on them, and we run it with you. If you want us to take on a growth goal, that is Growth Engine.' },
      { q: 'Do you build everything from scratch?', a: 'No. We recommend a tool you can buy wherever one does the job. We build only what you can’t buy, such as a brand-locked model or an AI persona made for you.' },
      { q: 'How do you actually deliver?', a: 'We audit the workflow, cut the waste, and then automate what is left. You approve the limits before any agent publishes.' },
      { q: 'Will everything actually look and sound like my brand?', a: 'That is the job of the brand-locked model. We train it on your voice, style and rules, and you approve what ships.' },
      { q: 'Do you work with consumer and FMCG brands?', a: 'Yes. They are a core focus, because they need fresh content for many products and markets.' },
      { q: 'How does pricing work?', a: 'Start with a free Diagnostic. The Sprint is a fixed price for two weeks. Studio Engine is a monthly subscription for modules 01, 02 and 03. Studio Partner adds the fourth module and a custom build. We never charge by the hour, and stablecoin settlement is available.' },
      { q: 'Where do we start?', a: 'With the free Diagnostic. You leave with one fix, whether or not we go further. The usual next step is the two-week Sprint.' },
      { q: 'Does this replace my team?', a: 'No. Your people keep the taste, the relationships and the decisions. The agents take on the repeat work.' },
    ],
    meta: {
      title: 'AI Studio: AI Content, Agents and Automation',
      description: 'AI agents and content pipelines that raise your output, inside the limits you approve. Start with a free diagnostic.',
    },
  },
}
