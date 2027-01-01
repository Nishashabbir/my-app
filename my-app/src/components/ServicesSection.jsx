import { useEffect, useRef, useState } from 'react'

const services = [
  {
    category: 'PRODUCT ENGINEERING / WEB',
    echo: 'WEB DEVELOPMENT',
    title: 'Web Product Engineering',
    description: 'Responsive, end-to-end web products built across the interface and backend, from the first interaction to a working application.',
    tools: 'REACT · JAVASCRIPT · PYTHON',
  },
  {
    category: 'DIGITAL COMMERCE / PLATFORMS',
    echo: 'E-COMMERCE',
    title: 'Commerce Platforms & Experiences',
    description: 'E-commerce and business platforms shaped around clear customer journeys, practical operations, and dependable performance.',
    tools: 'FRONTEND · BACKEND · RESPONSIVE DESIGN',
  },
  {
    category: 'CLOUD / DELIVERY',
    echo: 'CLOUD DEPLOYMENT',
    title: 'Cloud Enablement & Deployment',
    description: 'Azure foundations and deployment support that help applications run reliably and scale with the needs of the business.',
    tools: 'MICROSOFT AZURE · CLOUD SYSTEMS',
  },
  {
    category: 'INTELLIGENT SYSTEMS / AUTOMATION',
    echo: 'AI AUTOMATION',
    title: 'AI Workflow Engineering',
    description: 'Connected AI and automation workflows that reduce manual steps and bring business tools into a useful, repeatable process.',
    tools: 'N8N · GOHIGHLEVEL · GENERATIVE AI',
  },
]

export default function ServicesSection() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [activeService, setActiveService] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting)
    }, { threshold: 0.18 })

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      className={`services-section${isVisible ? ' is-visible' : ''}`}
      id="services"
      ref={sectionRef}
      aria-labelledby="services-heading"
    >
      <div className="services-section__inner">
        <header className="services-section__heading">
          <p>WHAT I CAN HELP YOU BUILD</p>
          <h2 id="services-heading">Services<span>.</span></h2>
        </header>

        <div
          className="services-grid"
          onMouseLeave={() => setActiveService(0)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setActiveService(0)
          }}
        >
          <span className="services-grid__echo" aria-hidden="true" key={services[activeService].echo}>
            {services[activeService].echo}
          </span>
          {services.map((service, index) => (
            <article
              className={`service-card${index % 2 === 0 ? ' enters-from-left' : ' enters-from-right'}`}
              key={service.title}
              style={{ '--service-delay': `${180 + index * 220}ms` }}
              onMouseEnter={() => setActiveService(index)}
              onClick={() => setActiveService(index)}
              onFocus={() => setActiveService(index)}
            >
              <div className="service-card__body">
                <p className="service-card__category">{service.category}</p>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="service-card__tools">{service.tools}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
