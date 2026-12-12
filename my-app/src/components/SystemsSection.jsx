import { useEffect, useRef, useState } from 'react'

const systems = [
  {
    echo: 'BUILD',
    label: 'DEVELOPMENT',
    title: 'Build for the web.',
    tools: ['JavaScript', 'React', 'HTML / CSS', 'Python'],
    more: ['C++', 'Git & GitHub', 'VS Code'],
  },
  {
    echo: 'CLOUD',
    label: 'CLOUD & INFRASTRUCTURE',
    title: 'Run it with confidence.',
    tools: ['Microsoft Azure · Certified', 'Virtual Machines', 'Networking'],
    more: ['Azure Storage', 'Microsoft Entra ID', 'Linux fundamentals', 'Docker basics'],
  },
  {
    echo: 'AUTOMATE',
    label: 'AUTOMATION & AI',
    title: 'Make the workflow work.',
    tools: ['n8n', 'GoHighLevel', 'Generative AI'],
    more: ['Agentic AI', 'AI automation', 'AI content creation', 'Figma'],
  },
]

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

export default function SystemsSection() {
  const sectionRef = useRef(null)
  const [activeSystem, setActiveSystem] = useState(0)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const updateFromScroll = () => {
      const sectionTop = section.getBoundingClientRect().top
      const progress = clamp((window.innerHeight - sectionTop) / section.offsetHeight, 0, 1)
      const current = Math.min(systems.length - 1, Math.floor(progress * systems.length))
      setActiveSystem((previous) => previous === current ? previous : current)
    }

    updateFromScroll()
    window.addEventListener('scroll', updateFromScroll, { passive: true })
    window.addEventListener('resize', updateFromScroll)
    return () => {
      window.removeEventListener('scroll', updateFromScroll)
      window.removeEventListener('resize', updateFromScroll)
    }
  }, [])

  useEffect(() => {
    setExpanded(false)
  }, [activeSystem])

  return (
    <section className="systems-section" ref={sectionRef} aria-labelledby="systems-heading">
      <div className="systems-section__stage">
        <header className="systems-section__heading">
          <p>TOOLCHAIN / WHAT I WORK WITH</p>
          <h2 id="systems-heading">Systems I Work With</h2>
        </header>

        <div className="systems-section__slides" aria-live="polite">
          {systems.map((system, index) => (
            <article
              className={'systems-slide' + (activeSystem === index ? ' is-active' : '')}
              key={system.label}
              aria-hidden={activeSystem !== index}
            >
              <span className="systems-slide__echo" aria-hidden="true">{system.echo}</span>
              <div className="systems-slide__content">
                <p className="systems-slide__label">{system.label}</p>
                <h3>{system.title}</h3>
                <div className="systems-slide__tools">
                  {system.tools.map((tool) => (
                    <span className={tool === 'n8n' || tool === 'GoHighLevel' || tool.startsWith('Microsoft Azure') ? 'is-accent' : ''} key={tool}>
                      {tool}
                    </span>
                  ))}
                </div>
                {expanded && (
                  <div className="systems-slide__more">
                    {system.more.map((tool) => <span key={tool}>{tool}</span>)}
                  </div>
                )}
                <button
                  className="systems-slide__toggle"
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setExpanded((value) => !value)}
                  tabIndex={activeSystem === index ? 0 : -1}
                >
                  {expanded ? 'SHOW LESS' : 'MORE TOOLS'} <span aria-hidden="true">{expanded ? '−' : '+'}</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="systems-section__progress" aria-hidden="true">
          <span style={{ transform: 'scaleX(' + ((activeSystem + 1) / systems.length) + ')' }} />
        </div>
      </div>
    </section>
  )
}
