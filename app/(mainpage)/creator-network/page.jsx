import { CREATOR_NETWORK_FAQ } from '../../config/creatorNetworkContent'
import CreatorNetworkPage from '../../components/CreatorNetworkPage'

export const metadata = {
  title: 'Creator Network: Get Paid to Work With Brands That Fit You',
  description: 'Join a curated network that matches vetted creators to paid brand campaigns, in Africa and beyond. Brands can brief a single campaign.',
  keywords: ['creator network', 'paid brand campaigns for creators', 'African creator network', 'hire creators in Nigeria', 'stablecoin creator payments'],
  openGraph: {
    title: 'Creator Network: Get Paid to Work With Brands That Fit You',
    description: 'Join a curated network that matches vetted creators to paid brand campaigns, in Africa and beyond. Brands can brief a single campaign.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chainfren Creator Network',
    description: 'Paid brand campaigns for vetted creators, in Africa and beyond.',
  },
}

function JsonLd() {
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: CREATOR_NETWORK_FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
  const serviceSchema = {
    '@context': 'https://schema.org', '@type': 'Service', serviceType: 'Creator marketing / influencer network',
    provider: { '@type': 'Organization', name: 'Chainfren' }, areaServed: ['Africa', 'Global'],
    audience: [{ '@type': 'Audience', audienceType: 'Brands' }, { '@type': 'Audience', audienceType: 'Creators' }],
    name: 'Chainfren Creator Network',
    description: 'A curated network of creators and partner agencies, with deep roots in Africa and reach beyond it. It matches creators to paid brand campaigns.',
  }
  const breadcrumbSchema = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Solutions', item: 'https://www.chainfren.com/products' },
      { '@type': 'ListItem', position: 2, name: 'Creator Network', item: 'https://chainfren.com/creator-network' },
    ],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </>
  )
}

export default function Page() {
  return (
    <>
      <JsonLd />
      <CreatorNetworkPage />
    </>
  )
}
