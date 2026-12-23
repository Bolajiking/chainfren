import SiteMessage from './components/SiteMessage'

export default function NotFound() {
  return (
    <SiteMessage
      title={<>We can&apos;t find that <em>page</em>.</>}
      text="It may have moved, or the link may be wrong. You can start again from here."
    />
  )
}
