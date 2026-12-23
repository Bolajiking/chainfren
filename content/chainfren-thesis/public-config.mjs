export const THESIS_CONTENT_VERSION = '2026.3'

export const PUBLIC_CTAS = {
  creators: { label: 'Explore for creators', href: '/for-creators' },
  brands: { label: 'Explore for brands', href: '/for-brands' },
  partners: { label: 'Partner with Chainfren', href: '/contact' },
  talent: { label: 'Join the team', href: '/contact' },
  executives: { label: 'Build Chainfren with us', href: '/contact' },
  supporters: { label: 'Follow the work', href: '/sabi' },
}

// IDs are stable internal keys from the 2026.1 edition. Labels and routes are the public names.
export const PUBLIC_PRODUCT_MATURITY = [
  { id: 'creator-growth-os', label: 'Growth Engine', description: 'A growth system for distributing directly to your audience: platform distribution, clipping, UGC, audience capture, and direct sales.', maturity: 'early-access', href: '/products/growth-engine' },
  { id: 'media-launchpad', label: 'Owned Channels', description: 'A media channel, powered by TiVi, for live and on-demand programming, commerce, direct payments, and audience relationships.', maturity: 'early-access', href: '/products/owned-channels' },
  { id: 'community-engine', label: 'Community', description: 'Membership and loyalty, designed with you as a pilot.', maturity: 'early-access', href: '/products/community' },
  { id: 'ai-agent-studio', label: 'AI Studio', description: 'Agents and content pipelines that raise your output, inside the limits you approve.', maturity: 'early-access', href: '/products/ai-studio' },
]

export const PUBLIC_INITIATIVE_MATURITY = [
  { id: 'creator-network', label: 'Creator Network', description: 'Vetted creators matched to paid brand campaigns.', maturity: 'live', href: '/creator-network' },
  { id: 'sabi', label: 'Sabi', description: "Chainfren's media and broadcasting product.", maturity: 'building', href: '/sabi' },
  { id: 'star-factor', label: 'Star Factor', description: 'A participatory entertainment product currently being built.', maturity: 'building', href: '/thesis/read/the-road-ahead' },
  { id: 'indy', label: 'Indy', description: 'A creator-focused AI business manager and roadmap direction.', maturity: 'directional', href: '/thesis/read/the-road-ahead' },
]

export const PUBLIC_PRODUCT_GROUPS = [
  { id: 'live', label: 'Live', itemIds: ['creator-network'] },
  { id: 'early-access', label: 'Early access', itemIds: ['creator-growth-os', 'media-launchpad', 'community-engine', 'ai-agent-studio'] },
  { id: 'building', label: 'Building', itemIds: ['star-factor', 'sabi'] },
  { id: 'roadmap', label: 'Roadmap', itemIds: ['indy'] },
]
