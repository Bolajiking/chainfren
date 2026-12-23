'use client'

import { useEffect, useState } from 'react'
import styles from '../thesis.module.css'
import { canLoadDesktopMap } from '@/lib/thesis/ownership-map.mjs'

export default function OwnershipMapLoader() {
  const [DesktopMap, setDesktopMap] = useState(null)

  useEffect(() => {
    const query = window.matchMedia('(min-width: 960px)')
    let active = true
    const load = () => {
      if (canLoadDesktopMap(query.matches) && !DesktopMap) import('./OwnershipMapDesktop').then((module) => active && setDesktopMap(() => module.default))
    }
    load()
    query.addEventListener('change', load)
    return () => { active = false; query.removeEventListener('change', load) }
  }, [DesktopMap])

  if (DesktopMap) return <DesktopMap />
  // Holds the map's space while it loads, so the outline below stays put.
  return (
    <>
      <div className={`${styles.ownershipMap} ${styles.ownershipMapLoading}`} aria-hidden="true" />
      <noscript><style>{`.${styles.ownershipMapLoading} { display: none; }`}</style></noscript>
    </>
  )
}
