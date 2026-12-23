import VerticalLandingTemplate from '../../../../components/VerticalLandingTemplate'
import { verticalJsonLd, verticalMetadata } from '../../../../config/solutionSchema'
import { SchemaScript } from '../../../../config/siteSchema'
import { data } from './data'

const SEO = {
  slug: 'creators',
  name: 'Content Creators',
  title: 'TiVi for Creators: You Are the Network | Chainfren Owned Channels',
  description: 'One channel for your live streams, videos, store and memberships. Your audience pays you directly, and TiVi takes no cut.',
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
