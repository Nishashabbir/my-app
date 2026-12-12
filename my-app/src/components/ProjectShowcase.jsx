import { useEffect, useRef, useState } from 'react'

const projects = [
  {
    name: 'CaseLens AI',
    description: 'A cyber investigation system for organizing digital evidence, examining leads, and building clear, traceable cases.',
    repo: 'https://github.com/Nishashabbir/Cyber_Investigation_System',
  },
  {
    name: 'MSAK IT Hub',
    description: 'A software house management platform. Its API and database manage company-wide data, control who can do what, and enforce business rules.',
    repo: 'https://github.com/Nishashabbir/MSAK-IT-Hub',
  },
  {
    name: 'AI Study Planner',
    description: 'An AI-powered study planner that helps learners organize subjects, build study schedules, and keep track of their progress.',
    repo: 'https://github.com/Nishashabbir/AI-Study-planner',
  },
  {
    name: 'Data Quality Agent',
    description: 'Hackathon 2 project. It analyzes uploaded datasets—their structure, columns, data types, and basic statistics—and detects missing values, duplicate records, outliers, and suspicious or inconsistent data.',
    repo: 'https://github.com/Nishashabbir/Data-quality-agent',
  },
  {
    name: 'MaintainIQ',
    description: 'Hackathon Project 1: a maintenance operations platform for tracking equipment, requests, work orders, and team activity.',
    repo: 'https://github.com/Nishashabbir/MaintainIQ',
  },
  {
    name: 'WanderLens',
    description: 'Internship project three: a travel and tour website for exploring destinations and discovering trip options.',
    repo: 'https://github.com/Nishashabbir/WanderLens',
  },
  {
    name: 'NIIR',
    description: 'A car website presenting vehicles and automotive details through a focused digital experience.',
    repo: 'https://github.com/Nishashabbir/CarWebsite',
  },
  {
    name: 'BioHub',
    description: 'A profile and website builder that brings your links together on one platform, inspired by Linktree.',
    repo: 'https://github.com/Nishashabbir/BioHub',
  },
  {
    name: 'Crochet Site',
    description: 'An e-commerce website for presenting handmade crochet products in a warm, considered storefront.',
    repo: 'https://github.com/Nishashabbir/Ecommerce_Store',
  },
]

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
const steps = projects.length + 1

export default function ProjectShowcase() {
  const sectionRef = useRef(null)
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const updateFromScroll = () => {
      const sectionTop = section.getBoundingClientRect().top
      const progress = clamp((window.innerHeight - sectionTop) / section.offsetHeight, 0, 1)
      const step = Math.min(steps - 1, Math.floor(progress * steps))
      setActiveStep((previous) => previous === step ? previous : step)
    }

    updateFromScroll()
    window.addEventListener('scroll', updateFromScroll, { passive: true })
    window.addEventListener('resize', updateFromScroll)
    return () => {
      window.removeEventListener('scroll', updateFromScroll)
      window.removeEventListener('resize', updateFromScroll)
    }
  }, [])

  return (
    <section className="project-showcase" id="projects" ref={sectionRef} aria-labelledby="projects-heading">
      <div className="project-showcase__stage">
        <header className="project-showcase__heading">
          <p>PORTFOLIO / SELECTED WORK</p>
          <h2 id="projects-heading">Projects</h2>
        </header>

        <div className="project-showcase__slides" aria-live="polite">
          {projects.map((project, index) => (
            <article
              className={'project-slide' + (activeStep === index ? ' is-active' : '')}
              key={project.name}
              aria-hidden={activeStep !== index}
            >
              <h3 className="project-slide__name">{project.name}</h3>
              <div className="project-slide__details">
                <p className="project-slide__description">{project.description}</p>
                <a
                  className="project-slide__repo"
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={'View ' + project.name + ' GitHub repository'}
                  tabIndex={activeStep === index ? 0 : -1}
                >
                  VIEW REPOSITORY <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}

          <article
            className={'project-slide project-slide--more' + (activeStep === projects.length ? ' is-active' : '')}
            aria-hidden={activeStep !== projects.length}
          >
            <div className="project-slide__more-content">
              <p>THE REST OF THE WORK</p>
              <h3>More projects<br />on GitHub.</h3>
              <a
                className="project-slide__repo"
                href="https://github.com/Nishashabbir"
                target="_blank"
                rel="noreferrer"
                tabIndex={activeStep === projects.length ? 0 : -1}
              >
                VISIT GITHUB PROFILE <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
