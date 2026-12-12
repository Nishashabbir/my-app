import portrait from '../assets/hero3.png'

const navigation = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#statement' },
  { label: 'SERVICES', href: '#skills' },
  { label: 'WORK', href: '#projects' },
  { label: 'BLOG', href: '#certifications' },
  { label: 'CONTACT US', href: '#contact' },
]
const socials = ['TIKTOK', 'INSTAGRAM', 'BEHANCE']

export default function Hero({ marqueeRef }) {
  return (
    <section className="hero" id="home" aria-label="Introduction">
      <div className="hero__background" aria-hidden="true" />

      <aside className="hero__description" aria-label="About me">
        <p>
          My goal is to create fast, scalable, and user-focused websites &mdash; especially for e-commerce, personal brands, and business platforms that need both strong visuals and practical functionality.
        </p>
      </aside>

      <nav className="hero__navigation" aria-label="Main navigation">
        <div className="hero__nav-column">
          {navigation.map((item) => <a href={item.href} key={item.label}>{item.label}</a>)}
        </div>
        <div className="hero__nav-column">
          {socials.map((item) => <a href="#" key={item}>{item}</a>)}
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
