import VerticalLandingTemplate from '../../../../components/VerticalLandingTemplate'
import { verticalJsonLd, verticalMetadata } from '../../../../config/solutionSchema'
import { SchemaScript } from '../../../../config/siteSchema'
import { data } from './data'

const SEO = {
  slug: 'sports',
  name: 'Sports & Leagues',
  title: 'TiVi for Sports: Your League\'s Own Streaming Channel | Chainfren Owned Channels',
  description: 'Live games, pay-per-view access, memberships and replays on a streaming channel for your league. Fans pay you directly.',
}

export const metadata = verticalMetadata(SEO)

export default function Page() {
  return (
    <>
      <SchemaScript schema={verticalJsonLd(SEO)} />
      <VerticalLandingTemplate data={data} />
    </>
  )
}
