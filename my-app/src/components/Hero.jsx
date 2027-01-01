import portrait from '../assets/hero3.png'

const navigation = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#statement' },
  { label: 'SERVICES', href: '#services' },
  { label: 'WORK', href: '#projects' },
  { label: 'BLOG', href: 'https://www.linkedin.com/in/nisha-shabbir-696758308/' },
  { label: 'CONTACT US', href: '#contact' },
]
const socials = [
  { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/nisha-shabbir-696758308/' },
  { label: 'GITHUB', href: 'https://github.com/Nishashabbir' },
]

export default function Hero({ marqueeRef, introFinished }) {
  return (
    <section className={`hero${introFinished ? ' hero--intro-ready' : ''}`} id="home" aria-label="Introduction">
      <div className="hero__background" aria-hidden="true" />

      <aside className="hero__description" aria-label="About me">
        <p className="hero__intro">
          Hi, I am <span className="hero__name">Nisha Shabbir</span>.
        </p>
        <p>
I create full-stack web experiences using React, JavaScript, and Python, and work with Microsoft Azure to support reliable cloud solutions. I also use AI and automation tools like n8n and GoHighLevel to build practical, efficient workflows.        </p>
      </aside>

      <nav className="hero__navigation" aria-label="Main navigation">
        <div className="hero__nav-column">
          {navigation.map((item) => <a href={item.href} key={item.label}>{item.label}</a>)}
        </div>
        <div className="hero__nav-column">
          {socials.map((item) => (
            <a href={item.href} key={item.label} target="_blank" rel="noreferrer">
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <div className="hero__statement" aria-label="It had to be this way">
        <div className="hero__marquee" ref={marqueeRef}>
          <span>IT HAD TO BE THIS WAY&nbsp; &middot; &nbsp;</span>
          <span aria-hidden="true">IT HAD TO BE THIS WAY&nbsp; &middot; &nbsp;</span>
        </div>
      </div>

      <img className="hero__portrait" src={portrait} alt="Portrait" />
    </section>
  )
}
