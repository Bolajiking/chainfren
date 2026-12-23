import VerticalLandingTemplate from '../../../../components/VerticalLandingTemplate'
import { verticalJsonLd, verticalMetadata } from '../../../../config/solutionSchema'
import { SchemaScript } from '../../../../config/siteSchema'
import { data } from './data'

const SEO = {
  slug: 'churches',
  name: 'Churches & Ministries',
  title: 'TiVi for Churches: A Streaming Channel for Your Ministry | Chainfren Owned Channels',
  description: 'Stream services without ads, take giving on the same page and keep a sermon library, on a channel under your church\'s name.',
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
