import VerticalLandingTemplate from '../../../../components/VerticalLandingTemplate'
import { verticalJsonLd, verticalMetadata } from '../../../../config/solutionSchema'
import { SchemaScript } from '../../../../config/siteSchema'
import { data } from './data'

const SEO = {
  slug: 'music',
  name: 'Music & Artists',
  title: 'TiVi for Music and Artists: Your Own MTV | Chainfren Owned Channels',
  description: 'Live sessions, music videos, merch and memberships on a channel of your own. Fans pay you directly, and TiVi takes no cut.',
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
