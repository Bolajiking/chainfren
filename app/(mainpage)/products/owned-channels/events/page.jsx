import VerticalLandingTemplate from '../../../../components/VerticalLandingTemplate'
import { verticalJsonLd, verticalMetadata } from '../../../../config/solutionSchema'
import { SchemaScript } from '../../../../config/siteSchema'
import { data } from './data'

const SEO = {
  slug: 'events',
  name: 'Events & Concerts',
  title: 'TiVi for Events and Concerts: Your Venue Never Closes | Chainfren Owned Channels',
  description: 'Stream your shows, sell pay-per-view tickets and keep a replay library on a channel under your own name. Buyers pay you directly.',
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
