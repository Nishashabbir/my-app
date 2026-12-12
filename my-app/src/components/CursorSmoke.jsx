import { useEffect, useRef } from 'react'

export default function CursorSmoke() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!canvas || !context || !finePointer.matches) return undefined

    const particles = []
    let animationFrame = 0
    let previousTime = performance.now()
    let pointer = null
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      canvas.width = Math.round(window.innerWidth * pixelRatio)
      canvas.height = Math.round(window.innerHeight * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    }

    const addParticle = (x, y) => {
      particles.push({
        x,
        y,
        radius: 14 + Math.random() * 15,
        life: 1,
        driftX: (Math.random() - 0.5) * 0.045,
        driftY: -0.025 - Math.random() * 0.045,
      })
      if (particles.length > 90) particles.splice(0, particles.length - 90)
    }

    const onPointerMove = (event) => {
      const next = { x: event.clientX, y: event.clientY }
      if (pointer) {
        const distance = Math.hypot(next.x - pointer.x, next.y - pointer.y)
        const steps = Math.max(1, Math.ceil(distance / 12))
        for (let step = 1; step <= steps; step += 1) {
          const progress = step / steps
          addParticle(
            pointer.x + (next.x - pointer.x) * progress,
            pointer.y + (next.y - pointer.y) * progress,
          )
        }
      }
      pointer = next
    }

    const draw = (time) => {
      const elapsed = Math.min(time - previousTime, 40)
      previousTime = time
      context.clearRect(0, 0, window.innerWidth, window.innerHeight)

      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index]
        particle.life -= elapsed / 720
        particle.x += particle.driftX * elapsed
        particle.y += particle.driftY * elapsed
        particle.radius += elapsed * 0.012
        if (particle.life <= 0) {
          particles.splice(index, 1)
          continue
        }

        const alpha = particle.life * 0.24
        const gradient = context.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.radius,
        )
        gradient.addColorStop(0, `rgba(255, 22, 30, ${alpha})`)
        gradient.addColorStop(0.36, `rgba(175, 0, 14, ${alpha * 0.72})`)
        gradient.addColorStop(1, 'rgba(80, 0, 8, 0)')
        context.fillStyle = gradient
        context.beginPath()
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        context.fill()
      }

      animationFrame = window.requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointerMove)
    animationFrame = window.requestAnimationFrame(draw)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  return <canvas className="cursor-smoke" ref={canvasRef} aria-hidden="true" />
}
