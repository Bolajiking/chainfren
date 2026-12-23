import VerticalLandingTemplate from '../../../../components/VerticalLandingTemplate'
import { verticalJsonLd, verticalMetadata } from '../../../../config/solutionSchema'
import { SchemaScript } from '../../../../config/siteSchema'
import { data } from './data'

const SEO = {
  slug: 'film',
  name: 'Film & Cinema',
  title: 'TiVi for Film and Cinema: Your Own Digital Cinema | Chainfren Owned Channels',
  description: 'Premiere films, host live Q&As and sell pay-per-view tickets on a digital cinema under your own name. Viewers pay you directly.',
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
