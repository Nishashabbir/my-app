import { useRef } from 'react'
import ChapterRail from './components/ChapterRail'
import CursorSmoke from './components/CursorSmoke'
import FallingScene from './components/FallingScene'
import Hero from './components/Hero'
import SkillsSection from './components/SkillsSection'
import ProjectShowcase from './components/ProjectShowcase'
import SystemsSection from './components/SystemsSection'
import CertificationsSection from './components/CertificationsSection'
import ContactSection from './components/ContactSection'
import StatementSection from './components/StatementSection'
import useScrollMarquee from './hooks/useScrollMarquee'
import './App.css'

function App() {
  const marqueeRef = useRef(null)
  const footerRef = useRef(null)

  useScrollMarquee(marqueeRef, footerRef)

  return (
    <main className="portfolio">
      <CursorSmoke />
      <Hero marqueeRef={marqueeRef} />
      <StatementSection />
      <FallingScene />
      <SkillsSection />
      <ProjectShowcase />
      <SystemsSection />
      <CertificationsSection />
      <ContactSection />
      <ChapterRail footerRef={footerRef} />
    </main>
  )
}

export default App


