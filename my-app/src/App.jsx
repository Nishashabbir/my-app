import { useRef } from 'react'
import ChapterRail from './components/ChapterRail'
import CursorSmoke from './components/CursorSmoke'
import FallingScene from './components/FallingScene'
import Hero from './components/Hero'
import HeroIntroReveal from './components/HeroIntroReveal'
import { useState } from 'react'
import SkillsSection from './components/SkillsSection'
import ServicesSection from './components/ServicesSection'
import ProjectShowcase from './components/ProjectShowcase'
import SystemsSection from './components/SystemsSection'
import CertificationsSection from './components/CertificationsSection'
import ContactSection from './components/ContactSection'
import LocationSection from './components/LocationSection'
import SiteFooter from './components/SiteFooter'
import StatementSection from './components/StatementSection'
import useScrollMarquee from './hooks/useScrollMarquee'
import './App.css'

function App() {
  const marqueeRef = useRef(null)
  const footerRef = useRef(null)
  const [heroIntroFinished, setHeroIntroFinished] = useState(false)

  useScrollMarquee(marqueeRef, footerRef)

  return (
    <>
      <main className="portfolio">
        <CursorSmoke />
        <Hero marqueeRef={marqueeRef} introFinished={heroIntroFinished} />
        <StatementSection />
        <FallingScene />
        <SkillsSection />
        <ServicesSection />
        <ProjectShowcase />
        <SystemsSection />
        <CertificationsSection />
        <ContactSection />
        <LocationSection />
        <SiteFooter />
        <ChapterRail footerRef={footerRef} />
      </main>
      <HeroIntroReveal onFinish={setHeroIntroFinished} />
    </>
  )
}

export default App


