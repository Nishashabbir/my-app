const groups = [
  {
    title: 'PORTFOLIO',
    links: [
      { label: 'About', href: '#statement' },
      { label: 'Skills', href: '#skills' },
      { label: 'Services', href: '#services' },
      { label: 'Selected work', href: '#projects' },
      { label: 'Certifications', href: '#certifications' },
    ],
  },
  {
    title: 'SERVICES',
    links: [
      { label: 'Web product engineering', href: '#services' },
      { label: 'Commerce platforms', href: '#services' },
      { label: 'Cloud deployment', href: '#services' },
      { label: 'AI workflow engineering', href: '#services' },
    ],
  },
]

const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nisha-shabbir-696758308/', mark: 'linkedin' },
  { label: 'GitHub', href: 'https://github.com/Nishashabbir', mark: 'github' },
]

export default function SiteFooter() {
  return (
    <footer className="site-footer" id="site-footer" aria-label="Site footer">
      <div className="site-footer__main">
        <div className="site-footer__identity">
          <a className="site-footer__brand" href="#home">Nisha Shabbir</a>
          <p>Full-stack web developer and cloud technician building thoughtful digital experiences.</p>
        </div>

        {groups.map((group) => (
          <nav className="site-footer__group" aria-label={group.title} key={group.title}>
            <h2>{group.title}</h2>
            {group.links.map((item) => <a href={item.href} key={item.label}>{item.label}</a>)}
          </nav>
        ))}

        <nav className="site-footer__group site-footer__group--connect" aria-label="Connect">
          <h2>CONNECT</h2>
          <a href="#contact">Contact</a>
          <a href="#location">Location</a>
          <div className="site-footer__socials" aria-label="Social profiles">
            {socials.map((item) => (
              <a href={item.href} key={item.label} target="_blank" rel="noreferrer" aria-label={item.label} title={item.label}>
                {item.mark === 'linkedin' ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.2 8.6H2.1V22h3.1V8.6ZM3.65 2A1.8 1.8 0 1 0 3.7 5.6 1.8 1.8 0 0 0 3.65 2ZM22 13.9c0-4.03-2.15-5.9-5.02-5.9a4.34 4.34 0 0 0-3.91 2.15V8.6H9.96V22h3.1v-7.18c0-1.9.36-3.75 2.73-3.75 2.34 0 2.37 2.18 2.37 3.88V22H22v-8.1Z" /></svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.31-3.76-1.31-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.11.08 1.7 1.14 1.7 1.14.99 1.69 2.6 1.2 3.23.91.1-.71.39-1.2.71-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.41.11-2.94 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.66.11 2.94.72.78 1.15 1.77 1.15 2.99 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.03.76 2.08v3.07c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" /></svg>
                )}
              </a>
            ))}
          </div>
        </nav>
      </div>

      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} Nisha Shabbir. All rights reserved.</span>
        <span>Bahawalpur, Pakistan</span>
      </div>
    </footer>
  )
}
