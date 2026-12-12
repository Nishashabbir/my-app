import { useEffect, useRef, useState } from 'react'

const skills = [
  { title: 'WEB DEVELOPMENT', detail: 'Building complete digital experiences.' },
  { title: 'FRONTEND + BACKEND', detail: 'Working across the full web stack.' },
  { title: 'PYTHON', detail: 'Python development and scripting.' },
  { title: 'CLOUD COMPUTING', detail: 'Microsoft Azure.' },
  { title: 'AGENTIC + GENERATIVE AI', detail: 'Intelligent tools and generative workflows.' },
  { title: 'AI AUTOMATION', detail: 'Automating useful, repeatable work.' },
  { title: 'AI CONTENT CREATION', detail: 'Creating content with AI-assisted workflows.' },
]

// The original line arrangement is snapped to evenly spaced rows and columns.
const linePaths = [
  'M40 180 H1560',
  'M40 180 L1560 720',
  'M40 720 L800 180',
  'M800 180 L1053.333 720',
  'M1053.333 720 L1560 180',
  'M800 180 L1560 720',
  'M40 450 H1560',
  'M40 720 H1560',
]

const lineSkillIndices = [0, 1, 2, 3, 4, 5, 6, 6]
const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

export default function SkillsSection() {
  const sectionRef = useRef(null)
  const lineRefs = useRef([])
  const [activeSkill, setActiveSkill] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    const lines = lineRefs.current
    if (!section || lines.length !== linePaths.length) return undefined

    const lineLengths = lines.map((line) => {
      const length = line.getTotalLength()
      line.style.strokeDasharray = `${length}`
      line.style.strokeDashoffset = `${length}`
      return length
    })
    const linesPerSkill = skills.map((_, skillIndex) => (
      lineSkillIndices.filter((index) => index === skillIndex).length
    ))

    const updateFromScroll = () => {
      const sectionTop = section.getBoundingClientRect().top
      const progress = clamp(
        (window.innerHeight - sectionTop) / section.offsetHeight,
        0,
        1,
      )
      const timeline = progress * skills.length
      const current = Math.min(skills.length - 1, Math.floor(timeline))
      setActiveSkill((previous) => previous === current ? previous : current)

      const lineOrder = Array(skills.length).fill(0)
      lines.forEach((line, index) => {
        const skillIndex = lineSkillIndices[index]
        const order = lineOrder[skillIndex]
        lineOrder[skillIndex] += 1
        const withinSkill = clamp(timeline - skillIndex, 0, 1)
        const lineProgress = clamp(withinSkill * linesPerSkill[skillIndex] - order, 0, 1)
        line.style.strokeDashoffset = `${lineLengths[index] * (1 - lineProgress)}`
      })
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
    <section className="skills-section" id="skills" ref={sectionRef} aria-labelledby="skills-heading">
      <div className="skills-section__stage">
        <svg className="skills-grid" viewBox="0 0 1600 900" preserveAspectRatio="none" shapeRendering="geometricPrecision" aria-hidden="true">
          <g className="skills-grid__guides">
            {linePaths.map((path) => <path d={path} key={path} />)}
          </g>
          <g className="skills-grid__drawn">
            {linePaths.map((path, index) => (
              <path d={path} key={path} ref={(element) => { lineRefs.current[index] = element }} />
            ))}
          </g>
        </svg>

        <header className="skills-section__intro">
          <h2 id="skills-heading">MY SKILLS</h2>
        </header>

        <div className="skills-section__slides" aria-live="polite">
          {skills.map((skill, index) => (
            <article
              className={`skill-slide${activeSkill === index ? ' is-active' : ''}`}
              key={skill.title}
              aria-hidden={activeSkill !== index}
            >
              <p className="skill-slide__label">SKILL&nbsp; 0{index + 1} / 0{skills.length}</p>
              <h2 className="skill-slide__title">{skill.title}</h2>
              <p className="skill-slide__description">{skill.detail}</p>
            </article>
          ))}
        </div>

        <span className="skills-section__counter">SCROLL TO EXPLORE&nbsp; · &nbsp;0{activeSkill + 1} / 0{skills.length}</span>
      </div>
    </section>
  )
}
