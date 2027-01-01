import { useEffect, useMemo, useRef, useState } from 'react'
import pakistanUrl from '../data/pakistan.geojson?url'

const VIEW = { width: 760, height: 620, inset: 38 }
const cities = [
  { name: 'Islamabad', lon: 73.0479, lat: 33.6844, label: 'north-east' },
  { name: 'Bahawalpur', lon: 71.6836, lat: 29.3956, label: 'west' },
]

function collectCoordinates(geometry) {
  const points = []
  const visit = (value) => {
    if (typeof value?.[0] === 'number' && typeof value?.[1] === 'number') points.push(value)
    else value?.forEach(visit)
  }
  visit(geometry.coordinates)
  return points
}

function getProjector(geometry) {
  const coordinates = collectCoordinates(geometry)
  const centerLat = 30.5
  const xFactor = Math.cos((centerLat * Math.PI) / 180)
  let minX = Infinity
  let maxX = -Infinity
  let minY = Infinity
  let maxY = -Infinity
  coordinates.forEach(([lon, lat]) => {
    const x = lon * xFactor
    const y = -lat
    minX = Math.min(minX, x)
    maxX = Math.max(maxX, x)
    minY = Math.min(minY, y)
    maxY = Math.max(maxY, y)
  })
  const scale = Math.min((VIEW.width - VIEW.inset * 2) / (maxX - minX), (VIEW.height - VIEW.inset * 2) / (maxY - minY))
  const offsetX = (VIEW.width - (maxX - minX) * scale) / 2
  const offsetY = (VIEW.height - (maxY - minY) * scale) / 2

  return ([lon, lat]) => ({
    x: offsetX + (lon * xFactor - minX) * scale,
    y: offsetY + (-lat - minY) * scale,
  })
}

function geometryToPath(geometry, project) {
  const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates
  return polygons.flatMap((polygon) => polygon.map((ring) => (
    ring.map((coordinate, index) => {
      const { x, y } = project(coordinate)
      return `${index === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`
    }).join(' ') + ' Z'
  ))).join(' ')
}

export default function LocationSection() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [feature, setFeature] = useState(null)
  const project = useMemo(() => feature ? getProjector(feature.geometry) : null, [feature])
  const path = useMemo(() => feature ? geometryToPath(feature.geometry, project) : '', [feature, project])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.18 })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    fetch(pakistanUrl, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Pakistan boundary could not be loaded')
        return response.json()
      })
      .then((data) => setFeature(data.features?.[0] ?? null))
      .catch((error) => {
        if (error.name !== 'AbortError') console.error(error)
      })
    return () => controller.abort()
  }, [])

  return (
    <section
      className={`location-section${isVisible ? ' is-visible' : ''}`}
      id="location"
      ref={sectionRef}
      aria-labelledby="location-heading"
    >
      <div className="location-section__inner">
        <header className="location-section__heading">
          <p className="location-section__eyebrow"><span /> LOCATION / PAKISTAN</p>
          <h2 id="location-heading">From Pakistan.<br /><em>Bahawalpur.</em></h2>
        </header>

        <div className="location-map" aria-label="Map of Pakistan marking Bahawalpur and Islamabad">
          {feature && project && (
          <svg className="location-map__svg" viewBox={`0 0 ${VIEW.width} ${VIEW.height}`} role="img" aria-labelledby="pakistan-map-title pakistan-map-description">
            <title id="pakistan-map-title">Pakistan and selected cities</title>
            <desc id="pakistan-map-description">A geographic outline of Pakistan with animated markers at Bahawalpur and Islamabad.</desc>
            <defs>
              <linearGradient id="pakistan-land" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#641018" stopOpacity=".52" />
                <stop offset="1" stopColor="#d20b18" stopOpacity=".15" />
              </linearGradient>
              <filter id="pakistan-glow" x="-200%" y="-200%" width="500%" height="500%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            <g className="location-map__grid" aria-hidden="true">
              <path d="M65 155H695 M65 310H695 M65 465H695 M190 35V585 M380 35V585 M570 35V585" />
            </g>
            <path className="location-map__land" pathLength="1" d={path} />
            {cities.map((city, index) => {
              const { x, y } = project([city.lon, city.lat])
              const labelOnLeft = city.label === 'west' || city.label === 'north-west'
              return (
                <g className={`location-map__city location-map__city--${city.label}`} key={city.name} style={{ '--city-delay': `${0.75 + index * 0.13}s` }}>
                  <circle className="location-map__ripple location-map__ripple--outer" cx={x} cy={y} r="7" />
                  <circle className="location-map__ripple location-map__ripple--inner" cx={x} cy={y} r="7" />
                  <circle className="location-map__dot" cx={x} cy={y} r="3.2" />
                  <path className="location-map__leader" d={labelOnLeft ? `M${x - 5},${y} h-17` : `M${x + 5},${y} h17`} />
                  <text className="location-map__label" x={labelOnLeft ? x - 25 : x + 25} y={y + 3} textAnchor={labelOnLeft ? 'end' : 'start'}>{city.name}</text>
                </g>
              )
            })}
          </svg>
          )}
          <span className="location-map__caption">PAKISTAN <i /> SOUTH ASIA</span>
        </div>
      </div>
    </section>
  )
}
