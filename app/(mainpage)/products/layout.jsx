import { SITE } from '../../config/siteSchema'

// Metadata for the /products overview route. Child product pages export their
// own metadata, which overrides this per-route.
export const metadata = {
  title: { absolute: 'Solutions: Four Ways to Own What You Build | Chainfren' },
  description:
    'Chainfren’s four solutions: Growth Engine, Owned Channels, Community, and AI Studio. Together they help creators and brands grow, and own what they build.',
  alternates: { canonical: `${SITE.url}/products` },
  openGraph: {
    title: 'Chainfren Solutions: Four Ways to Own What You Build',
    description: 'Growth Engine, Owned Channels, Community, and AI Studio: ownership and distribution infrastructure for creators and brands.',
    url: `${SITE.url}/products`,
    type: 'website',
    siteName: 'Chainfren',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chainfren Solutions: Four Ways to Own What You Build',
    description: 'Growth Engine, Owned Channels, Community, and AI Studio.',
  },
}

export default function ProductsLayout({ children }) {
  return children
}
