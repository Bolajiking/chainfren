import GrowthEngine from '../../../components/GrowthEngine'
import { solutionJsonLd, solutionMetadata, JsonLd } from '../../../config/solutionSchema'

export const metadata = solutionMetadata('growth-engine')

export default function Page() {
  return (
    <>
      <JsonLd blocks={solutionJsonLd('growth-engine')} />
      <GrowthEngine />
    </>
  )
}
