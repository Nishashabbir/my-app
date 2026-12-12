import { useEffect, useRef } from 'react'

export default function StatementSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const title = section?.querySelector('.statement-section__title')
    if (!section || !title) return undefined

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        section.classList.add('is-visible')
      } else {
        section.classList.remove('is-visible')
      }
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -14% 0px',
    })

    observer.observe(title)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="statement-section" id="statement" ref={sectionRef} aria-labelledby="statement-title">
      <div className="statement-section__content">
        <p className="statement-section__eyebrow">A different kind of digital experience</p>
        <h1 className="statement-section__title" id="statement-title">
          <span className="statement-section__word statement-section__word--first">THIS WILL</span>
          <em className="statement-section__word statement-section__word--feel">FEEL</em>
          <span className="statement-section__word statement-section__word--last">DIFFERENT</span>
        </h1>
        <p className="statement-section__copy">
          I bring thoughtful interfaces and dependable cloud systems together to create digital experiences that feel clear, move quickly, and work beautifully across every screen. Every detail has a purpose, from the first impression to the smallest interaction.
        </p>
      </div>
    </section>
  )
}
