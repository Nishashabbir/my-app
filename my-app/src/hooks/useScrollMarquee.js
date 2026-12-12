import { useEffect } from 'react'

export default function useScrollMarquee(marqueeRef, footerRef) {
  useEffect(() => {
    const marquee = marqueeRef.current
    const footer = footerRef.current
    let previousY = window.scrollY
    let offset = 0
    let velocity = -34
    let targetVelocity = -34
    let loopWidth = marquee?.children[0]?.getBoundingClientRect().width || 0
    let previousTime = performance.now()
    let resetTimer
    let animationFrame

    const measure = () => {
      loopWidth = marquee?.children[0]?.getBoundingClientRect().width || 0
    }

    const onScroll = () => {
      const currentY = window.scrollY
      const distance = currentY - previousY
      previousY = currentY

      if (distance > 0) {
        targetVelocity = 52 + Math.min(16, distance * 0.45)
        footer?.classList.add('is-scrolling-down')
      } else if (distance < 0) {
        targetVelocity = -34
        footer?.classList.remove('is-scrolling-down')
      }

      window.clearTimeout(resetTimer)
      resetTimer = window.setTimeout(() => {
        targetVelocity = -34
        footer?.classList.remove('is-scrolling-down')
      }, 260)
    }

    const animateMarquee = (time) => {
      const elapsed = Math.min(time - previousTime, 40)
      previousTime = time
      velocity += (targetVelocity - velocity) * (1 - Math.exp(-elapsed / 180))
      offset += velocity * elapsed / 1000

      if (loopWidth > 0) {
        if (offset <= -loopWidth) offset += loopWidth
        if (offset >= 0) offset -= loopWidth
        marquee.style.transform = `translate3d(${offset}px, 0, 0)`
      }

      animationFrame = window.requestAnimationFrame(animateMarquee)
    }

    animationFrame = window.requestAnimationFrame(animateMarquee)
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.clearTimeout(resetTimer)
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', onScroll)
    }
  }, [marqueeRef, footerRef])
}
