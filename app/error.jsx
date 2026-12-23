'use client'
import SiteMessage from './components/SiteMessage'

export default function Error({ reset }) {
  return (
    <SiteMessage
      title={<>Something went <em>wrong</em>.</>}
      text="Please try again. If it keeps happening, come back in a few minutes."
      onRetry={() => reset()}
    />
  )
}
