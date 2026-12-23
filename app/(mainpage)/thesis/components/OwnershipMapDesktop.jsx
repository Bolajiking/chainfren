'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import styles from '../thesis.module.css'
import { resolveMapClaim } from '@/lib/thesis/ownership-map.mjs'
import { THESIS_CLAIMS, THESIS_EDGES } from '@/content/chainfren-thesis/claims.mjs'
import { THESIS_MAP_GEOMETRY, THESIS_MAP_LAYOUT, THESIS_MAP_ROUTES } from '@/content/chainfren-thesis/map-layout.mjs'

const { canvas: CANVAS, node: NODE } = THESIS_MAP_GEOMETRY
const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

// A node fits about 27 characters a line. Longer titles break near the middle, at a space.
const titleLines = (title) => {
  if (title.length <= 27) return [title]
  const middle = title.length / 2
  const spaces = [...title.matchAll(/ /g)].map((match) => match.index)
  const at = spaces.reduce((best, index) => (Math.abs(index - middle) < Math.abs(best - middle) ? index : best))
  return [title.slice(0, at), title.slice(at + 1)]
}

export default function OwnershipMapDesktop() {
  const claims = THESIS_CLAIMS
  const edges = THESIS_EDGES
  const layout = THESIS_MAP_LAYOUT
  const validIds = useMemo(() => new Set(claims.map((claim) => claim.id)), [claims])
  const claimsById = useMemo(() => new Map(claims.map((claim) => [claim.id, claim])), [claims])
  const start = typeof window === 'undefined' ? null : new URLSearchParams(window.location.search).get('claim')
  const [selected, setSelected] = useState(resolveMapClaim(claims, start))
  const [view, setView] = useState({ x: 0, y: 0, scale: 0.9 })
  const drag = useRef(null)
  const selectedClaim = claims.find((claim) => claim.id === selected) || claims[0]

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('claim')
    if (requested !== selected) {
      window.history.replaceState(null, '', `${window.location.pathname}?claim=${encodeURIComponent(selected)}${window.location.hash}`)
    }
  }, [selected])

  const select = (id) => setSelected(validIds.has(id) ? id : resolveMapClaim(claims, null))
  const zoom = (amount) => setView((current) => ({ ...current, scale: clamp(current.scale + amount, 0.55, 1.45) }))
  const fit = () => setView({ x: 0, y: 0, scale: 0.9 })
  const point = (event) => ({ x: event.clientX, y: event.clientY })

  return (
    <section className={styles.ownershipMap} aria-labelledby="ownership-map-title">
      <div className={styles.mapToolbar}>
        <div><h2 id="ownership-map-title">Explore the ownership map</h2><p id="map-help">Select a claim, drag the canvas, or use the zoom controls.</p></div>
        <div className={styles.mapControls} aria-label="Map controls">
          <button type="button" onClick={() => zoom(-0.15)} aria-label="Zoom out">−</button>
          <button type="button" onClick={() => zoom(0.15)} aria-label="Zoom in">+</button>
          <button type="button" onClick={fit}>Fit map</button>
        </div>
      </div>
      <div className={styles.mapViewport} role="region" aria-label="Ownership claim map" aria-describedby="map-help" onPointerDown={(event) => { drag.current = point(event); event.currentTarget.setPointerCapture(event.pointerId) }} onPointerMove={(event) => { if (!drag.current) return; const next = point(event); setView((current) => ({ ...current, x: current.x + next.x - drag.current.x, y: current.y + next.y - drag.current.y })); drag.current = next }} onPointerUp={() => { drag.current = null }}>
        <svg viewBox={`0 0 ${CANVAS.width} ${CANVAS.height}`}>
          <defs>
            <marker id="ownership-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="strokeWidth">
              <path d="M 0 0 L 8 4 L 0 8 z" />
            </marker>
          </defs>
          <g transform={`translate(${view.x} ${view.y}) scale(${view.scale})`}>
            {edges.map((edge) => {
              const sourceClaim = claimsById.get(edge.from)
              const targetClaim = claimsById.get(edge.to)
              const route = THESIS_MAP_ROUTES[edge.id]
              const labelStart = route.points[route.labelSegment]
              const labelFinish = route.points[route.labelSegment + 1]
              const label = { x: (labelStart.x + labelFinish.x) / 2, y: (labelStart.y + labelFinish.y) / 2 }
              return (
                <g key={edge.id} role="img" aria-label={`${sourceClaim.title} ${edge.relation} ${targetClaim.title}`}>
                  <title>{`${sourceClaim.title} ${edge.relation} ${targetClaim.title}`}</title>
                  <polyline className={styles.mapEdge} points={route.points.map(({ x, y }) => `${x},${y}`).join(' ')} markerEnd="url(#ownership-arrow)" />
                  <text className={styles.mapEdgeLabel} x={label.x} y={label.y} textAnchor="middle" dominantBaseline="middle">{edge.relation}</text>
                </g>
              )
            })}
            {claims.map((claim) => { const position = layout[claim.id]; const active = claim.id === selected; const lines = titleLines(claim.title); const wrapped = lines.length > 1; return <g key={claim.id} className={`${styles.mapNode} ${active ? styles.mapNodeActive : ''}`} transform={`translate(${position.x} ${position.y})`} tabIndex="0" role="button" aria-pressed={active} aria-label={`Select ${claim.title}`} onClick={() => select(claim.id)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); select(claim.id) } }}><rect width={NODE.width} height={NODE.height} rx="12" /><text x="16" y={wrapped ? 19 : 26}>{lines.map((line, index) => <tspan key={line} x="16" dy={index ? 16 : 0}>{line}</tspan>)}</text><text x="16" y={wrapped ? 51 : 45}>{claim.type}</text></g> })}
          </g>
        </svg>
      </div>
      <aside className={styles.mapDetails} aria-live="polite">
        <p className={styles.kicker}>{selectedClaim.type}</p><h3>{selectedClaim.title}</h3><p>{selectedClaim.summary}</p>
        <Link href={`/thesis/read/${selectedClaim.chapterSlug}`}>Read the chapter</Link>
      </aside>
    </section>
  )
}
