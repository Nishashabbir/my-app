import { useEffect, useState } from 'react'
import tornTop from '../assets/torn-reveal-top.png'
import tornBottom from '../assets/torn-reveal-bottom.png'

const INTRO_HOLD_MS = 800
const INTRO_ZOOM_MS = 1400

function shouldPlayIntro() {
  if (typeof window === 'undefined') return false
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function getZoomScale() {
  const shortSide = Math.max(1, Math.min(window.innerWidth, window.innerHeight))
  const diagonalRatio = Math.hypot(window.innerWidth, window.innerHeight) / shortSide
  return Math.max(2.35, diagonalRatio + 0.35)
}

export default function HeroIntroReveal({ onFinish }) {
  const [isVisible, setIsVisible] = useState(shouldPlayIntro)
  const [isExpanding, setIsExpanding] = useState(false)
  const [zoomScale, setZoomScale] = useState(2.4)

  useEffect(() => {
    if (!isVisible) {
      onFinish()
      return undefined
    }

    let disposed = false
    let finished = false
    const timers = []
    const root = document.documentElement
    const body = document.body
    const oldRootOverflow = root.style.overflow
    const oldBodyOverflow = body.style.overflow
    const restoreScroll = () => {
      root.style.overflow = oldRootOverflow
      body.style.overflow = oldBodyOverflow
    }

    root.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    setZoomScale(getZoomScale())

    const finish = () => {
      if (disposed || finished) return
      finished = true
      setIsVisible(false)
      onFinish()
      restoreScroll()
    }

    const preload = (src) => new Promise((resolve, reject) => {
      const image = new Image()
      image.onload = resolve
      image.onerror = reject
      image.src = src
    })

    Promise.all([preload(tornTop), preload(tornBottom)])
      .then(() => {
        if (disposed) return
        timers.push(window.setTimeout(() => setIsExpanding(true), INTRO_HOLD_MS))
        timers.push(window.setTimeout(finish, INTRO_HOLD_MS + INTRO_ZOOM_MS))
      })
      .catch(finish)

    const updateScale = () => setZoomScale(getZoomScale())
    window.addEventListener('resize', updateScale)

    return () => {
      disposed = true
      timers.forEach(window.clearTimeout)
      window.removeEventListener('resize', updateScale)
      restoreScroll()
    }
  }, [isVisible, onFinish])

  if (!isVisible) return null

  return (
    <div
      className={`hero-intro-reveal${isExpanding ? ' is-expanding' : ''}`}
      style={{ '--tear-zoom-scale': zoomScale }}
      aria-hidden="true"
    >
      <img className="hero-intro-reveal__paper hero-intro-reveal__paper--top" src={tornTop} alt="" />
      <img className="hero-intro-reveal__paper hero-intro-reveal__paper--bottom" src={tornBottom} alt="" />
    </div>
  )
}
