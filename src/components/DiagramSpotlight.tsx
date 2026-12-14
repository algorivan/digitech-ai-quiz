import { DIAGRAM_IMAGES } from '../data/diagrams'

export interface DiagramHotspot {
  id: string
  label: string
  xPct: number
  yPct: number
}

interface DiagramSpotlightProps {
  imageName: string
  alt: string
  badge?: string
  caption?: string
  hotspots?: DiagramHotspot[]
  activeHotspotId?: string
  onSelectHotspot?: (id: string) => void
  compact?: boolean
}

export function DiagramSpotlight({
  imageName,
  alt,
  badge,
  caption,
  hotspots,
  activeHotspotId,
  onSelectHotspot,
  compact = false,
}: DiagramSpotlightProps) {
  const src = DIAGRAM_IMAGES[imageName] ?? `${import.meta.env.BASE_URL}images/${imageName}`

  return (
    <figure className={`diagram-frame ${compact ? 'is-compact' : ''}`}>
      {badge && (
        <div className="diagram-top-bar">
          <span className="diagram-badge">{badge}</span>
          {hotspots && hotspots.length > 0 && onSelectHotspot && (
            <span className="diagram-hint">Klik titik pada diagram</span>
          )}
        </div>
      )}

      <div className="diagram-media-wrap">
        <img
          src={src}
          alt={alt}
          className="diagram-img"
          loading="eager"
          decoding="async"
        />

        {hotspots &&
          hotspots.map((spot) => {
            const isActive = spot.id === activeHotspotId
            const interactive = Boolean(onSelectHotspot)
            if (interactive) {
              return (
                <button
                  key={spot.id}
                  type="button"
                  className={`diagram-pin ${isActive ? 'is-active' : ''}`}
                  style={{ left: `${spot.xPct}%`, top: `${spot.yPct}%` }}
                  onClick={() => onSelectHotspot?.(spot.id)}
                  aria-pressed={isActive}
                >
                  <span className="diagram-pin-dot" />
                  <span className="diagram-pin-label">{spot.label}</span>
                </button>
              )
            }
            return (
              <div
                key={spot.id}
                className={`diagram-pin is-static ${isActive ? 'is-active' : ''}`}
                style={{ left: `${spot.xPct}%`, top: `${spot.yPct}%` }}
              >
                <span className="diagram-pin-dot" />
                <span className="diagram-pin-label">{spot.label}</span>
              </div>
            )
          })}
      </div>

      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  )
}
