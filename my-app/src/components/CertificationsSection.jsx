import { useEffect, useRef, useState } from 'react'

const credentials = [
  { name: 'Microsoft Azure', field: 'CLOUD COMPUTING', issuer: 'Microsoft', echo: 'AZURE', file: '/certificates/microsoft-azure.pdf' },
  { name: 'AI Professional Certificate', field: 'ARTIFICIAL INTELLIGENCE', issuer: 'Google', echo: 'GOOGLE AI', file: '/certificates/google-ai-professional.pdf' },
  { name: 'Agentic & Generative AI Application Developer', field: 'AI APPLICATION DEVELOPMENT', issuer: 'Pak Angels & HEC', echo: 'AGENTIC AI', file: '/certificates/agentic-generative-ai.pdf' },
  { name: 'Web Developer', field: 'WEB DEVELOPMENT', issuer: 'NAVTTC Pakistan', echo: 'WEB', file: '/certificates/web-developer.pdf' },
]

export default function CertificationsSection() {
  const sectionRef = useRef(null)
  const [revealed, setRevealed] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const credential = credentials[activeIndex]

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const observer = new IntersectionObserver(([entry]) => setRevealed(entry.isIntersecting), { threshold: 0.12 })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      className={'certifications-section' + (revealed ? ' is-revealed' : '')}
      id="certifications"
      ref={sectionRef}
      aria-labelledby="certifications-heading"
    >
      <div className="certifications-section__inner">
        <header className="certifications-section__heading">
          <p className="certifications-section__eyebrow">CREDENTIALS / VERIFIED KNOWLEDGE</p>
          <h2 id="certifications-heading">Certifications</h2>
        </header>

        <div className="credentials-showcase" key={credential.name}>
          <span className="credentials-showcase__ghost" aria-hidden="true">{credential.echo}</span>
          <div className="credentials-showcase__meta">
            <span>0{activeIndex + 1} <i /> 0{credentials.length}</span>
            <span>{credential.field}</span>
          </div>
          <div className="credentials-showcase__detail" aria-live="polite">
            <p>{credential.issuer}</p>
            <h3>{credential.name}</h3>
            <a className="credentials-showcase__certificate" href={credential.file} target="_blank" rel="noreferrer">
              SEE THE CERTIFICATE <span aria-hidden="true">↗</span>
            </a>
          </div>
          <nav className="credentials-showcase__nav" aria-label="Choose a certification">
            {credentials.map((item, index) => (
              <button
                className={activeIndex === index ? 'is-active' : ''}
                key={item.name}
                type="button"
                aria-current={activeIndex === index ? 'true' : undefined}
                onClick={() => setActiveIndex(index)}
              >
                <span>0{index + 1}</span>{item.name}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </section>
  )
}
